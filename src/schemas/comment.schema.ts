import { z } from 'zod';
import { ObjectIdString } from '../types';
import { objectIdSchema } from './user.schema';

export const createCommentSchema = z.object({
    postId: objectIdSchema,
    userId: objectIdSchema,
    content: z.string().min(1).max(1024)
});

export const updateCommentSchema = createCommentSchema.partial();

export const commentSchema = z.object({
    _id: objectIdSchema.optional(),
    postId: objectIdSchema,
    userId: objectIdSchema,
    content: z.string(),
    createdAt: z.date()
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
export type CommentOutput = z.infer<typeof commentSchema> & { _id?: ObjectIdString };
