import { Router } from 'express';

import { TaskController } from '../controllers/task.controller';
import { authenticationMiddleware } from '../middleware/authentication.middleware';
import { authorize } from '../middleware/authorization.middleware';
import { validate } from '../middleware/validate.middleware';
import { InMemoryTaskRepository } from '../repositories/in-memory-task.repository';
import { TaskService } from '../services/task.service';
import { ROLES } from '../utils/constants';
import { createTaskSchema, updateTaskStatusSchema } from './task.schema';

const repository = new InMemoryTaskRepository();
const service = new TaskService(repository);
const controller = new TaskController(service);

const taskRouter = Router();

taskRouter.get('/', authenticationMiddleware, controller.listTasks);
taskRouter.post(
  '/',
  authenticationMiddleware,
  authorize(ROLES.ADMIN, ROLES.USER),
  validate(createTaskSchema),
  controller.createTask
);
taskRouter.patch(
  '/:taskId/status',
  authenticationMiddleware,
  authorize(ROLES.ADMIN),
  validate(updateTaskStatusSchema),
  controller.updateTaskStatus
);

export { taskRouter };
