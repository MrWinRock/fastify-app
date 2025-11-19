import { FastifyInstance } from 'fastify';
import { createPostSchema, updatePostSchema } from '../schemas/post.schema';
import { objectIdSchema } from '../schemas/user.schema';
import { PostService } from '../services/post.service';

export default async function postRoutes(fastify: FastifyInstance) {
    const svc = new PostService(fastify);

    fastify.post('/posts', async (req, reply) => {
        const data = createPostSchema.parse(req.body);
        const post = await svc.create({ ...data, likes: data.likes ?? 0 });
        reply.code(201).send(post);
    });

    fastify.get('/posts', async (_req, reply) => {
        reply.send(await svc.list());
    });

    fastify.get('/posts/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const post = await svc.get(id);
        if (!post) return reply.code(404).send({ message: 'Not found' });
        reply.send(post);
    });

    fastify.get('/users/:userId/posts', async (req, reply) => {
        const userId = objectIdSchema.parse((req.params as any).userId);
        reply.send(await svc.listByUser(userId));
    });

    fastify.patch('/posts/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const data = updatePostSchema.parse(req.body);
        const updated = await svc.update(id, data);
        if (!updated) return reply.code(404).send({ message: 'Not found' });
        reply.send(updated);
    });

    fastify.post('/posts/:id/like', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const updated = await svc.like(id);
        if (!updated) return reply.code(404).send({ message: 'Not found' });
        reply.send(updated);
    });

    fastify.delete('/posts/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const ok = await svc.delete(id);
        if (!ok) return reply.code(404).send({ message: 'Not found' });
        reply.code(204).send();
    });
}
