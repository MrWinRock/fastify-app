import { FastifyInstance } from 'fastify';
import { CreatePostDTO, Post, UpdatePostDTO } from '../types';
import { ObjectId } from 'mongodb';

export class PostRepository {
    private collection() { return this.fastify.mongo.db!.collection<Post>('posts'); }
    constructor(private fastify: FastifyInstance) { }

    async create(data: CreatePostDTO): Promise<Post> {
        const doc: Post = { ...data, likes: data.likes ?? 0, createdAt: new Date() } as Post;
        const res = await this.collection().insertOne(doc as any);
        doc._id = (res.insertedId as any).toString();
        return doc;
    }
    async findById(id: string): Promise<Post | null> { return this.collection().findOne({ _id: new ObjectId(id) } as any); }
    async list(): Promise<Post[]> { return this.collection().find().sort({ createdAt: -1 }).toArray(); }
    async listByUser(userId: string): Promise<Post[]> { return this.collection().find({ userId }).sort({ createdAt: -1 }).toArray(); }
    async update(id: string, data: UpdatePostDTO): Promise<Post | null> {
        await this.collection().updateOne({ _id: new ObjectId(id) } as any, { $set: data });
        return this.findById(id);
    }
    async delete(id: string): Promise<boolean> { const r = await this.collection().deleteOne({ _id: new ObjectId(id) } as any); return r.deletedCount === 1; }
    async incrementLikes(id: string): Promise<Post | null> {
        await this.collection().updateOne({ _id: new ObjectId(id) } as any, { $inc: { likes: 1 } });
        return this.findById(id);
    }
}
