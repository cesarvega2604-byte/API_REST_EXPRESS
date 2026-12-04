import express, { Express, NextFunction, Request, Response } from 'express';
import { requestLogger } from './middlewares/logger.middleware';
import apiRouter from './routes';
import { globalErrorHandler } from './middlewares/errorHandler.middleware';

export const createApp = (): Express => {
  const app = express();

  app.use(express.json());
  app.use(requestLogger);

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok', service: 'ControlLabs API' });
  });

  app.use('/api/v1', apiRouter);

  if (process.env.NODE_ENV !== 'production') {
    app.get('/__test/error', (_req: Request, _res: Response, next: NextFunction) => {
      next(new Error('Error de prueba controlado en desarrollo'));
    });
  }

  app.use((_req: Request, res: Response) => {
    res.status(404).json({
      success: false,
      error: 'Ruta no encontrada.'
    });
  });

  app.use(globalErrorHandler);

  return app;
};
