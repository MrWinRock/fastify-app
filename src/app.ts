import Fastify from 'fastify';
import cors from '@fastify/cors';
import envPlugin from './plugins/env';
import mongodbPlugin from './plugins/mongodb';
import userRoutes from './routes/user.routes';
import postRoutes from './routes/post.routes';
import commentRoutes from './routes/comment.routes';

export function buildApp() {
    const app = Fastify({ logger: true });

    app.register(envPlugin);
    app.register(cors, { origin: true });
    app.register(mongodbPlugin);

    app.register(userRoutes);
    app.register(postRoutes);
    app.register(commentRoutes);

    app.get('/health', async () => ({ status: 'ok' }));

    return app;
}
