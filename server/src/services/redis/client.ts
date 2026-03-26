import dotenv from 'dotenv';
import { createClient, defineScript } from 'redis';

dotenv.config();

const redisClient = createClient({
    socket: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379'),
    },
    scripts: {
        // SỬA LẠI: Logic Atomic cho Single Session
        setSession: defineScript({
            NUMBER_OF_KEYS: 1,
            SCRIPT: `
                local sessionKey = KEYS[1]
                local newSessionId = ARGV[1]
                local ttl = tonumber(ARGV[2])

                -- Trong Lua Redis, key không tồn tại trả về nil (không phải false)
                local oldSessionId = redis.call('GET', sessionKey)

                -- Nếu có session cũ và nó KHÁC với cái mới đang login
                if oldSessionId and oldSessionId ~= newSessionId then
                    -- Đánh dấu session cũ bị kick (60s để báo lỗi cho user cũ)
                    redis.call('SETEX', 'session:kicked:' .. oldSessionId, 60, '1')
                end

                -- Luôn cập nhật session mới nhất cho User
                redis.call('SETEX', sessionKey, ttl, newSessionId)

                return oldSessionId or ""
            `,
            transformArguments(userId: string, newSessionId: string, ttlSeconds: number): string[] {
                return [`user:${userId}:session`, String(newSessionId), String(ttlSeconds)];
            },
            transformReply(reply: unknown): string | null {
                return reply === "" ? null : (reply as string);
            }
        } as any),

        deleteSession: defineScript({
            NUMBER_OF_KEYS: 1,
            SCRIPT: `
                local current = redis.call('GET', KEYS[1])
                if current == ARGV[1] then
                    redis.call('DEL', KEYS[1])
                    return 1
                end
                return 0
            `,
            transformArguments(userId: string, sessionId: string): string[] {
                return [`user:${userId}:session`, String(sessionId)];
            },
            transformReply(reply: unknown): number {
                return reply as number;
            }
        } as any)
    }
});

redisClient.on('error', (err) => console.error('❌ Redis Error:', err.message));
redisClient.connect().catch(() => console.warn('⚠️ Redis offline, using DB fallback.'));

export { redisClient };