import { randomUUID } from 'crypto';
import { redisClient } from './client.js';
import { User } from '../../models/user.model.js';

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
    
    // TẦNG 1: KIỂM TRA REDIS (Ưu tiên tốc độ)
    if (isRedisReady()) {
        try {
            const currentSessionId = await redisClient.get(`user:${userId}:session`);

            // Khớp hoàn toàn -> OK
            if (currentSessionId === sessionId) return 'valid';

            // Nếu Redis có một ID khác (đang login thiết bị khác)
            if (currentSessionId !== null) {
                const isKicked = await redisClient.get(`session:kicked:${sessionId}`);
                if (isKicked) return 'kicked';
                
                console.log(`[Session] SID mismatch in Redis, checking DB for user ${userId}`);
            }
        } catch (err) {
            console.error('[Session] Redis check error:', err);
        }
    }

    // TẦNG 2: FALLBACK MONGODB (Điểm tựa cuối cùng)
    try {
        const user = await User.findById(userId).select('refreshToken');
        
        // Không thấy User hoặc không có refreshToken -> Thực sự invalid
        if (user.refreshToken !== sessionId) return 'invalid';

        // KIỂM TRA CHÉO: Nếu SID trong Token trùng với SID trong DB 
        // -> Nghĩa là Redis bị lệch/mất data, nhưng session vẫn là hợp lệ nhất.
        if (user.refreshToken === sessionId) {
            if (isRedisReady()) {
                await redisClient.set(`user:${userId}:session`, sessionId, {
                    EX: SESSION_TTL_SECONDS
                });
                console.log(`[Session] Lazy-restored SID ${sessionId} for user ${userId}`);
            }
            return 'valid';
        }

        // Nếu SID trong DB đã là cái khác -> Chắc chắn session này đã cũ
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