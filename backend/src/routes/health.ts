import express, { Request, Response } from 'express';
import sequelize from '../config/database';
import config from '../config';

const router = express.Router();

router.get('/health', async (_req: Request, res: Response) => {
  try {
    await sequelize.authenticate();
    
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      database: 'connected',
      environment: config.env,
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      database: 'disconnected',
      environment: config.env,
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

router.get('/api/status', (_req: Request, res: Response) => {
  res.status(200).json({
    service: 'Amazon Affiliate Automation Backend',
    version: '1.0.0',
    environment: config.env,
    port: config.port,
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

export default router;
