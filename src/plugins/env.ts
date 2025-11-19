import fp from 'fastify-plugin';
import env from '@fastify/env';

const schema = {
    type: 'object',
    required: ['MONGODB_URI', 'MONGODB_DB_NAME'],
    properties: {
        PORT: { type: 'string', default: '3000' },
        MONGODB_URI: { type: 'string' },
        MONGODB_DB_NAME: { type: 'string' }
    }
};

export default fp(async function envPlugin(fastify) {
    await fastify.register(env, {
        dotenv: true,
        schema,
        data: process.env
    });
});

export type EnvConfig = {
    PORT: string;
    MONGODB_URI: string;
    MONGODB_DB_NAME: string;
};
