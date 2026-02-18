export interface Task {
  id: string;
  title: string;
  done: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTaskPayload {
  title: string;
}

export interface TaskRepository {
  create(payload: CreateTaskPayload): Promise<Task>;
  getAll(): Promise<Task[]>;
  findById(taskId: string): Promise<Task | null>;
  updateStatus(taskId: string, done: boolean): Promise<Task | null>;
}
