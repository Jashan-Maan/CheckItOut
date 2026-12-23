import { z } from "zod";

export const createPostSchema = z.object({
  content: z.string().trim().min(1).max(2000),
  imageUrl: z.string().trim().url().optional(),
});

export const updatePostSchema = z
  .object({
    content: z.string().trim().min(1).max(2000).optional(),
    imageUrl: z.string().trim().url().optional(),
  })
  .refine((body) => body.content !== undefined || body.imageUrl !== undefined, {
    message: "Please provide image url or content to modify.",
  });

export type CreatePostBody = z.infer<typeof createPostSchema>;
export type UpdatePostBody = z.infer<typeof updatePostSchema>;
