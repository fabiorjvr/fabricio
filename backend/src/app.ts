import express from 'express';
import cors from 'cors';
import generationRoutes from './routes/generation.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', generationRoutes);

export default app;
