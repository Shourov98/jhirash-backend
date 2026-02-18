import { ConflictError, NotFoundError, ValidationError } from '../errors/base-app-error';
import type { TaskRepository } from '../repositories/task.repository';

export interface CreateTaskInput {
  title: string;
}

export interface UpdateTaskStatusInput {
  taskId: string;
  done: boolean;
}

/**
 * Task business logic, decoupled from transport and persistence frameworks.
 */
export class TaskService {
  constructor(private readonly taskRepository: TaskRepository) {}

  /**
   * Creates a new task if no existing task has the same normalized title.
   * Time complexity: O(n) because duplicate check scans task list.
   * Space complexity: O(n) from repository list retrieval.
   * Trade-off: ensures uniqueness in service layer while keeping repository simple.
   */
  async createTask(input: CreateTaskInput) {
    const title = input.title.trim();

    if (!title) {
      throw new ValidationError('Task title is required');
    }

    const tasks = await this.taskRepository.getAll();
    const duplicate = tasks.some((task) => task.title.toLowerCase() === title.toLowerCase());

    if (duplicate) {
      throw new ConflictError('Task title already exists', { title });
    }

    return this.taskRepository.create({ title });
  }

  /**
   * Returns all tasks sorted by latest creation timestamp.
   * Time complexity: O(n log n) in repository due to sort.
   * Space complexity: O(n) for copied list.
   */
  async listTasks() {
    return this.taskRepository.getAll();
  }

  /**
   * Updates completion status for an existing task.
   * Time complexity: O(n) for repository lookup/update in memory.
   * Space complexity: O(1)
   */
  async updateTaskStatus(input: UpdateTaskStatusInput) {
    const task = await this.taskRepository.findById(input.taskId);

    if (!task) {
      throw new NotFoundError('Task not found', { taskId: input.taskId });
    }

    if (task.done === input.done) {
      throw new ConflictError('Task already has requested status', {
        taskId: input.taskId,
        done: input.done
      });
    }

    return this.taskRepository.updateStatus(input.taskId, input.done);
  }
}
