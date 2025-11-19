import { FastifyInstance } from 'fastify';
import { createCommentSchema, updateCommentSchema } from '../schemas/comment.schema';
import { objectIdSchema } from '../schemas/user.schema';
import { CommentService } from '../services/comment.service';

export default async function commentRoutes(fastify: FastifyInstance) {
    const svc = new CommentService(fastify);

    fastify.post('/posts/:postId/comments', async (req, reply) => {
        const postId = objectIdSchema.parse((req.params as any).postId);
        const data = createCommentSchema.parse(req.body);
        const comment = await svc.create({ ...data, postId });
        reply.code(201).send(comment);
    });

    fastify.get('/posts/:postId/comments', async (req, reply) => {
        const postId = objectIdSchema.parse((req.params as any).postId);
        reply.send(await svc.listByPost(postId));
    });

    fastify.get('/comments/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const comment = await svc.get(id);
        if (!comment) return reply.code(404).send({ message: 'Not found' });
        reply.send(comment);
    });

    fastify.patch('/comments/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const data = updateCommentSchema.parse(req.body);
        const updated = await svc.update(id, data);
        if (!updated) return reply.code(404).send({ message: 'Not found' });
        reply.send(updated);
    });

    fastify.delete('/comments/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const ok = await svc.delete(id);
        if (!ok) return reply.code(404).send({ message: 'Not found' });
        reply.code(204).send();
    });
}
