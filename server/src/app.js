import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import applicationRoutes from './routes/applicationRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 200 }));
app.get('/api/health', (req, res) => res.json({ success: true, message: 'Job Tracker API is running' }));
app.use('/api/applications', applicationRoutes);
app.use(notFound);
app.use(errorHandler);
export default app;
