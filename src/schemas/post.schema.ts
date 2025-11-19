import { z } from 'zod';
import { ObjectIdString } from '../types';
import { objectIdSchema } from './user.schema';

export const createPostSchema = z.object({
    userId: objectIdSchema,
    title: z.string().min(3).max(256),
    content: z.string().min(1),
    likes: z.number().int().nonnegative().optional()
});

export const updatePostSchema = createPostSchema.partial();

export const postSchema = z.object({
    _id: objectIdSchema.optional(),
    userId: objectIdSchema,
    title: z.string(),
    content: z.string(),
    likes: z.number().int().nonnegative(),
    createdAt: z.date()
});

export type CreatePostInput = z.infer<typeof createPostSchema> & { likes?: number };
export type UpdatePostInput = z.infer<typeof updatePostSchema>;
export type PostOutput = z.infer<typeof postSchema> & { _id?: ObjectIdString };
