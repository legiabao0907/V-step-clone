import { randomUUID } from 'crypto';
import { redisClient } from './client';
import { User } from '../../models/user.model';

const SESSION_TTL_SECONDS = parseInt(process.env.SESSION_TTL_SECONDS || '864000');
const isRedisReady = (): boolean => redisClient.isReady;

/**
 * TẠO SESSION (Khi Login)
 */
export const createSession = async (userId: string): Promise<string> => {
    const newSessionId = randomUUID();
    if (!isRedisReady()) return newSessionId;

    try {
        // Lua sẽ tự động kick các session cũ khác ID này
        await (redisClient as any).setSession(userId, newSessionId, SESSION_TTL_SECONDS);
    } catch (err) {
        console.error('[Session] Create error:', err);
    }
    return newSessionId;
};

/**
 * VALIDATE SESSION (Trong Middleware - Quan trọng nhất)
 */
export const validateSession = async (
    userId: string,
    sessionId: string
): Promise<'valid' | 'kicked' | 'invalid'> => {
    
    // TẦNG 1: KIỂM TRA REDIS (Atomic Sliding Expiration qua Lua script)
    if (isRedisReady()) {
        try {
            const status = await (redisClient as any).touchSession(userId, sessionId, SESSION_TTL_SECONDS);
            
            // Nếu 'valid', Lua đã tự gia hạn EXPIRE
            // Nếu 'kicked', Lua đã check 'session:kicked:...'
            if (status === 'valid' || status === 'kicked') {
                return status;
            }

            // Nếu 'invalid', có thể Redis bị mất data hoặc session quá hạn, nhảy qua fallback DB
            console.log(`[Session] Redis returned 'invalid' for user ${userId}, checking DB...`);
        } catch (err) {
            console.error('[Session] Redis check error:', err);
        }
    }

    // TẦNG 2: FALLBACK MONGODB (Điểm tựa cuối cùng)
    try {
        const user = await User.findById(userId).select('refreshToken');
        
        console.log(`[Session] Fallback DB Check: User=${userId}, DB_SID=${user?.refreshToken}, Token_SID=${sessionId}`);

        // Không thấy User hoặc không có refreshToken -> Thực sự invalid
        if (!user || user.refreshToken !== sessionId) {
            console.log(`[Session] Validation FAILED for user ${userId}. SID mismatch.`);
            return 'invalid';
        }

        // KIỂM TRA CHÉO: Nếu SID trong Token trùng với SID trong DB 
        // -> Nghĩa là Redis bị lệch/mất data, nhưng session vẫn là hợp lệ nhất.
        if (user.refreshToken === sessionId) {
            if (isRedisReady()) {
                // Restore session về Redis + Set TTL mới (Sliding)
                await (redisClient as any).setSession(userId, sessionId, SESSION_TTL_SECONDS);
                console.log(`[Session] Lazy-restored SID ${sessionId} for user ${userId}`);
            }
            return 'valid';
        }

        return 'invalid';
    } catch (err) {
        console.error('[Session] DB fallback error:', err);
        return 'invalid';
    }
};
/**
 * XÓA SESSION (Khi Logout)
 */
export const deleteSession = async (userId: string, sessionId: string): Promise<boolean> => {
    if (!isRedisReady()) return false;
    try {
        const result = await (redisClient as any).deleteSession(userId, sessionId);
        return result === 1;
    } catch (err) {
        return false;
    }
};