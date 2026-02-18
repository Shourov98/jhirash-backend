import { z } from 'zod';

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'title is required').max(140, 'title must be <= 140 chars')
  }),
  params: z.object({}),
  query: z.object({})
});

export const updateTaskStatusSchema = z.object({
  body: z.object({
    done: z.boolean()
  }),
  params: z.object({
    taskId: z.string().uuid('taskId must be a valid UUID')
  }),
  query: z.object({})
});
