import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { env } from './config/env';
import { errorHandlerMiddleware } from './middleware/error-handler.middleware';
import { notFoundMiddleware } from './middleware/not-found.middleware';
import { requestContextMiddleware } from './middleware/request-context.middleware';
import { requestLoggerMiddleware } from './middleware/request-logger.middleware';
import { apiRouter } from './routes';

export const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(requestContextMiddleware);
app.use(requestLoggerMiddleware);
app.use(env.API_PREFIX, apiRouter);
app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);
