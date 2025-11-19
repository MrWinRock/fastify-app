import { z } from 'zod';
import { ObjectIdString } from '../types';

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

export const objectIdSchema = z.string().regex(objectIdRegex, 'Invalid ObjectId');

export const createUserSchema = z.object({
    username: z.string().min(3).max(32),
    email: z.string().email(),
    password: z.string().min(8).max(128)
});

export const updateUserSchema = createUserSchema.partial();

export const userSchema = z.object({
    _id: objectIdSchema.optional(),
    username: z.string(),
    email: z.string().email(),
    password: z.string(),
    createdAt: z.date()
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UserOutput = z.infer<typeof userSchema> & { _id?: ObjectIdString };
