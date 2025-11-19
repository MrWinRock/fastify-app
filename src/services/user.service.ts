import { FastifyInstance } from 'fastify';
import bcrypt from 'bcrypt';
import { CreateUserDTO, UpdateUserDTO, User } from '../types';
import { UserRepository } from '../repositories/user.repository';

export class UserService {
    private repo: UserRepository;
    constructor(private fastify: FastifyInstance) {
        this.repo = new UserRepository(fastify);
    }

    async create(data: CreateUserDTO): Promise<User> {
        const hashed = await bcrypt.hash(data.password, 10);
        return this.repo.create({ ...data, password: hashed });
    }

    async list(): Promise<User[]> { return this.repo.list(); }
    async get(id: string): Promise<User | null> { return this.repo.findById(id); }
    async update(id: string, data: UpdateUserDTO): Promise<User | null> {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        return this.repo.update(id, data);
    }
    async delete(id: string): Promise<boolean> { return this.repo.delete(id); }
}
