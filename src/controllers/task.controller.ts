import { StatusCodes } from 'http-status-codes';
import type { NextFunction, Request, Response } from 'express';

import type { TaskService } from '../services/task.service';

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  /**
   * Handles task creation request.
   */
  createTask = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const task = await this.taskService.createTask({
        title: String(req.body.title)
      });

      res.status(StatusCodes.CREATED).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Handles task list request.
   */
  listTasks = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const tasks = await this.taskService.listTasks();
      res.status(StatusCodes.OK).json({
        success: true,
        data: tasks
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Handles task status update request.
   */
  updateTaskStatus = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const task = await this.taskService.updateTaskStatus({
        taskId: req.params.taskId,
        done: Boolean(req.body.done)
      });

      res.status(StatusCodes.OK).json({
        success: true,
        data: task
      });
    } catch (error) {
      next(error);
    }
  };
}
