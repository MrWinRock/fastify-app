import { FastifyInstance } from 'fastify';
import { objectIdSchema, createUserSchema, updateUserSchema } from '../schemas/user.schema';
import { UserService } from '../services/user.service';

export default async function userRoutes(fastify: FastifyInstance) {
    const svc = new UserService(fastify);

    fastify.post('/users', async (req, reply) => {
        const parsed = createUserSchema.parse(req.body);
        const user = await svc.create(parsed);
        reply.code(201).send(user);
    });

    fastify.get('/users', async (_req, reply) => {
        reply.send(await svc.list());
    });

    fastify.get('/users/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const user = await svc.get(id);
        if (!user) return reply.code(404).send({ message: 'Not found' });
        reply.send(user);
    });

    fastify.patch('/users/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const data = updateUserSchema.parse(req.body);
        const updated = await svc.update(id, data);
        if (!updated) return reply.code(404).send({ message: 'Not found' });
        reply.send(updated);
    });

    fastify.delete('/users/:id', async (req, reply) => {
        const id = objectIdSchema.parse((req.params as any).id);
        const ok = await svc.delete(id);
        if (!ok) return reply.code(404).send({ message: 'Not found' });
        reply.code(204).send();
    });
}
