import { FastifyInstance } from 'fastify';
import { CreateCommentDTO, Comment, UpdateCommentDTO } from '../types';
import { CommentRepository } from '../repositories/comment.repository';

export class CommentService {
    private repo: CommentRepository;
    constructor(private fastify: FastifyInstance) { this.repo = new CommentRepository(fastify); }

    async create(data: CreateCommentDTO): Promise<Comment> { return this.repo.create(data); }
    async listByPost(postId: string): Promise<Comment[]> { return this.repo.listByPost(postId); }
    async get(id: string): Promise<Comment | null> { return this.repo.findById(id); }
    async update(id: string, data: UpdateCommentDTO): Promise<Comment | null> { return this.repo.update(id, data); }
    async delete(id: string): Promise<boolean> { return this.repo.delete(id); }
}
