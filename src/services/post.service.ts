import { FastifyInstance } from 'fastify';
import { CreatePostDTO, Post, UpdatePostDTO } from '../types';
import { PostRepository } from '../repositories/post.repository';

export class PostService {
    private repo: PostRepository;
    constructor(private fastify: FastifyInstance) { this.repo = new PostRepository(fastify); }

    async create(data: CreatePostDTO): Promise<Post> { return this.repo.create(data); }
    async list(): Promise<Post[]> { return this.repo.list(); }
    async listByUser(userId: string): Promise<Post[]> { return this.repo.listByUser(userId); }
    async get(id: string): Promise<Post | null> { return this.repo.findById(id); }
    async update(id: string, data: UpdatePostDTO): Promise<Post | null> { return this.repo.update(id, data); }
    async delete(id: string): Promise<boolean> { return this.repo.delete(id); }
    async like(id: string): Promise<Post | null> { return this.repo.incrementLikes(id); }
}
