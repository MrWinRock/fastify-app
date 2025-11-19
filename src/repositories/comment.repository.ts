import { FastifyInstance } from 'fastify';
import { Comment, CreateCommentDTO, UpdateCommentDTO } from '../types';
import { ObjectId } from 'mongodb';

export class CommentRepository {
    private collection() { return this.fastify.mongo.db!.collection<Comment>('comments'); }
    constructor(private fastify: FastifyInstance) { }

    async create(data: CreateCommentDTO): Promise<Comment> {
        const doc: Comment = { ...data, createdAt: new Date() } as Comment;
        const res = await this.collection().insertOne(doc as any);
        doc._id = (res.insertedId as any).toString();
        return doc;
    }
    async findById(id: string): Promise<Comment | null> { return this.collection().findOne({ _id: new ObjectId(id) } as any); }
    async listByPost(postId: string): Promise<Comment[]> { return this.collection().find({ postId }).sort({ createdAt: -1 }).toArray(); }
    async update(id: string, data: UpdateCommentDTO): Promise<Comment | null> {
        await this.collection().updateOne({ _id: new ObjectId(id) } as any, { $set: data });
        return this.findById(id);
    }
    async delete(id: string): Promise<boolean> { const r = await this.collection().deleteOne({ _id: new ObjectId(id) } as any); return r.deletedCount === 1; }
}
