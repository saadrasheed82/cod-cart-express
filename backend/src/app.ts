import express, { Application } from 'express';
import cors from 'cors';
import { errorHandler, notFoundHandler, requestLogger } from './middleware';
import routes from './routes';

const app: Application = express();

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

app.use(requestLogger);

app.use('/', routes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
