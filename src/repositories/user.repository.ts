import { FastifyInstance } from 'fastify';
import { CreateUserDTO, UpdateUserDTO, User } from '../types';
import { ObjectId } from 'mongodb';

export class UserRepository {
    private collection() {
        return this.fastify.mongo.db!.collection<User>('users');
    }
    constructor(private fastify: FastifyInstance) { }

    async create(data: CreateUserDTO): Promise<User> {
        const doc: User = { ...data, createdAt: new Date() } as User;
        const res = await this.collection().insertOne(doc as any);
        // insertedId may be typed as string or ObjectId; normalize to string
        doc._id = (res.insertedId as any).toString();
        return doc;
    }

    async findById(id: string): Promise<User | null> {
        return this.collection().findOne({ _id: new ObjectId(id) } as any);
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.collection().findOne({ email } as any);
    }

    async list(): Promise<User[]> {
        return this.collection().find().sort({ createdAt: -1 }).toArray();
    }

    async update(id: string, data: UpdateUserDTO): Promise<User | null> {
        await this.collection().updateOne({ _id: new ObjectId(id) } as any, { $set: data });
        return this.findById(id);
    }

    async delete(id: string): Promise<boolean> {
        const res = await this.collection().deleteOne({ _id: new ObjectId(id) } as any);
        return res.deletedCount === 1;
    }
}
