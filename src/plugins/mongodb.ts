import fp from 'fastify-plugin';
import mongodb from '@fastify/mongodb';
import { EnvConfig } from './env';

export default fp(async function mongodbPlugin(fastify: import('fastify').FastifyInstance & { config?: EnvConfig }) {
    const cfg = fastify.config as EnvConfig;
    await fastify.register(mongodb, {
        forceClose: true,
        url: cfg.MONGODB_URI,
        database: cfg.MONGODB_DB_NAME
    });
});
