import express from 'express';
import healthRoutes from './health';

const router = express.Router();

router.use('/', healthRoutes);

export default router;
