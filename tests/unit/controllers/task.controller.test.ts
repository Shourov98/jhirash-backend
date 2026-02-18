import { StatusCodes } from 'http-status-codes';
import type { NextFunction, Request, Response } from 'express';

import { TaskController } from '../../../src/controllers/task.controller';
import type { TaskService } from '../../../src/services/task.service';

describe('TaskController', () => {
  const mockService: jest.Mocked<TaskService> = {
    createTask: jest.fn(),
    listTasks: jest.fn(),
    updateTaskStatus: jest.fn()
  } as unknown as jest.Mocked<TaskService>;

  const controller = new TaskController(mockService);

  const response = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis()
  } as unknown as Response;

  const next = jest.fn() as NextFunction;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('returns 201 for createTask success', async () => {
    const req = {
      body: {
        title: 'Build tests'
      }
    } as Request;

    mockService.createTask.mockResolvedValue({ id: '1', title: 'Build tests', done: false });

    await controller.createTask(req, response, next);

    expect(response.status).toHaveBeenCalledWith(StatusCodes.CREATED);
    expect(next).not.toHaveBeenCalled();
  });

  it('forwards service errors from createTask', async () => {
    const req = { body: { title: 'X' } } as Request;
    const error = new Error('boom');
    mockService.createTask.mockRejectedValue(error);

    await controller.createTask(req, response, next);

    expect(next).toHaveBeenCalledWith(error);
  });

  it('returns 200 for listTasks success', async () => {
    mockService.listTasks.mockResolvedValue([]);

    await controller.listTasks({} as Request, response, next);

    expect(response.status).toHaveBeenCalledWith(StatusCodes.OK);
    expect(next).not.toHaveBeenCalled();
  });

  it('returns 200 for updateTaskStatus success', async () => {
    const req = {
      params: { taskId: '8f72f08b-2d2d-4b37-b6b8-2fbe9f582018' },
      body: { done: true }
    } as unknown as Request;

    mockService.updateTaskStatus.mockResolvedValue({
      id: '8f72f08b-2d2d-4b37-b6b8-2fbe9f582018',
      title: 'task',
      done: true
    });

    await controller.updateTaskStatus(req, response, next);

    expect(response.status).toHaveBeenCalledWith(StatusCodes.OK);
  });
});
