import { randomUUID } from 'node:crypto';

import type { CreateTaskPayload, Task, TaskRepository } from './task.repository';

/**
 * In-memory repository to keep persistence concerns isolated during bootstrap.
 * Time complexity:
 * - create: O(1)
 * - getAll: O(n)
 * - findById: O(n)
 * - updateStatus: O(n)
 * Space complexity: O(n), where n is stored task count.
 * Trade-off: simplicity and testability over persistence guarantees.
 */
export class InMemoryTaskRepository implements TaskRepository {
  private readonly tasks = new Map<string, Task>();

  async create(payload: CreateTaskPayload): Promise<Task> {
    const now = new Date();
    const task: Task = {
      id: randomUUID(),
      title: payload.title,
      done: false,
      createdAt: now,
      updatedAt: now
    };

    this.tasks.set(task.id, task);
    return task;
  }

  async getAll(): Promise<Task[]> {
    return [...this.tasks.values()].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async findById(taskId: string): Promise<Task | null> {
    return this.tasks.get(taskId) ?? null;
  }

  async updateStatus(taskId: string, done: boolean): Promise<Task | null> {
    const task = this.tasks.get(taskId);

    if (!task) {
      return null;
    }

    const updated: Task = {
      ...task,
      done,
      updatedAt: new Date()
    };

    this.tasks.set(taskId, updated);
    return updated;
  }
}
