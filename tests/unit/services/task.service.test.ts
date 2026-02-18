import { ConflictError, NotFoundError, ValidationError } from '../../../src/errors/base-app-error';
import { TaskService } from '../../../src/services/task.service';
import type { Task, TaskRepository } from '../../../src/repositories/task.repository';

const makeTask = (overrides?: Partial<Task>): Task => ({
  id: '8f72f08b-2d2d-4b37-b6b8-2fbe9f582018',
  title: 'Task A',
  done: false,
  createdAt: new Date('2026-02-17T00:00:00.000Z'),
  updatedAt: new Date('2026-02-17T00:00:00.000Z'),
  ...overrides
});

describe('TaskService', () => {
  const repository: jest.Mocked<TaskRepository> = {
    create: jest.fn(),
    getAll: jest.fn(),
    findById: jest.fn(),
    updateStatus: jest.fn()
  };

  const service = new TaskService(repository);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a task when title is unique', async () => {
    repository.getAll.mockResolvedValue([]);
    const created = makeTask({ title: 'New Task' });
    repository.create.mockResolvedValue(created);

    const result = await service.createTask({ title: ' New Task ' });

    expect(repository.create).toHaveBeenCalledWith({ title: 'New Task' });
    expect(result).toEqual(created);
  });

  it('throws ValidationError when title is empty', async () => {
    await expect(service.createTask({ title: '   ' })).rejects.toBeInstanceOf(ValidationError);
  });

  it('throws ConflictError when duplicate title exists', async () => {
    repository.getAll.mockResolvedValue([makeTask({ title: 'Task A' })]);

    await expect(service.createTask({ title: 'task a' })).rejects.toBeInstanceOf(ConflictError);
  });

  it('lists tasks via repository', async () => {
    const tasks = [makeTask()];
    repository.getAll.mockResolvedValue(tasks);

    const result = await service.listTasks();

    expect(result).toEqual(tasks);
  });

  it('updates task status when task exists and status changes', async () => {
    const task = makeTask({ done: false });
    const updated = makeTask({ done: true, updatedAt: new Date('2026-02-17T00:01:00.000Z') });
    repository.findById.mockResolvedValue(task);
    repository.updateStatus.mockResolvedValue(updated);

    const result = await service.updateTaskStatus({ taskId: task.id, done: true });

    expect(repository.updateStatus).toHaveBeenCalledWith(task.id, true);
    expect(result).toEqual(updated);
  });

  it('throws NotFoundError when task does not exist', async () => {
    repository.findById.mockResolvedValue(null);

    await expect(
      service.updateTaskStatus({ taskId: '7f72f08b-2d2d-4b37-b6b8-2fbe9f582018', done: true })
    ).rejects.toBeInstanceOf(NotFoundError);
  });

  it('throws ConflictError when status is unchanged', async () => {
    const task = makeTask({ done: true });
    repository.findById.mockResolvedValue(task);

    await expect(service.updateTaskStatus({ taskId: task.id, done: true })).rejects.toBeInstanceOf(
      ConflictError
    );
  });
});
