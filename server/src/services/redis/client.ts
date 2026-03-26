// File: src/services/redis/redis.service.ts
import { createClient, defineScript } from 'redis';

const redisClient = createClient({
    socket: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379')
    },
    scripts: {
        handleSession: defineScript({
            NUMBER_OF_KEYS: 1,
            SCRIPT: `
                local oldSession = redis.call('GET', KEYS[1])
                redis.call('SET', KEYS[1], ARGV[1])
                return oldSession
            `,
            transformArguments(userId: string, newSessionId: string): string[] {
                return [`user:${userId}:session`, newSessionId];
            },
            transformReply(reply: any) { return reply; }
        } as any)
    }
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));
redisClient.connect().catch(console.error);

export { redisClient };