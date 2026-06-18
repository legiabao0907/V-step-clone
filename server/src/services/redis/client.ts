import dotenv from 'dotenv';
import { createClient, defineScript } from 'redis';

dotenv.config();

const redisClient = createClient({
    socket: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379'),
    },
    scripts: {
        setSession: defineScript({
            NUMBER_OF_KEYS: 1,
            SCRIPT: `
                local sessionKey = KEYS[1]
                local newSessionId = ARGV[1]
                local ttl = tonumber(ARGV[2])
                local oldSessionId = redis.call('GET', sessionKey)
                if oldSessionId and oldSessionId ~= newSessionId then
                    redis.call('SETEX', 'session:kicked:' .. oldSessionId, 60, '1')
                end
                redis.call('SETEX', sessionKey, ttl, newSessionId)
                return oldSessionId or ""
            `,
            parseCommand(parser: any, userId: string, newSessionId: string, ttlSeconds: number) {
                parser.pushKey(`user:${userId}:session`);
                parser.push(String(newSessionId));
                parser.push(String(ttlSeconds));
            },
            transformReply(reply: any): string | null {
                return reply === "" ? null : (reply as string);
            }
        }),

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
            parseCommand(parser: any, userId: string, sessionId: string) {
                parser.pushKey(`user:${userId}:session`);
                parser.push(String(sessionId));
            },
            transformReply(reply: any): number {
                return reply as number;
            }
        }),

        touchSession: defineScript({
            NUMBER_OF_KEYS: 1,
            SCRIPT: `
                local sessionKey = KEYS[1]
                local sessionId = ARGV[1]
                local ttl = tonumber(ARGV[2])
                local current = redis.call('GET', sessionKey)
                if current == sessionId then
                    redis.call('EXPIRE', sessionKey, ttl)
                    return 'valid'
                end
                local kicked = redis.call('GET', 'session:kicked:' .. sessionId)
                if kicked then
                    return 'kicked'
                end
                return 'invalid'
            `,
            parseCommand(parser: any, userId: string, sessionId: string, ttl: number) {
                parser.pushKey(`user:${userId}:session`);
                parser.push(String(sessionId));
                parser.push(String(ttl));
            },
            transformReply(reply: any): string {
                return reply as string;
            }
        })
    }
});

redisClient.on('error', (err) => console.error(' Redis Error:', err.message));
redisClient.connect().catch(() => console.warn('Redis offline, using DB fallback.'));

export { redisClient };