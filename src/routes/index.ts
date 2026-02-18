import { Router } from 'express';

import { taskRouter } from './task.route';

const apiRouter = Router();

apiRouter.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'ok'
    }
  });
});

apiRouter.use('/tasks', taskRouter);

export { apiRouter };
