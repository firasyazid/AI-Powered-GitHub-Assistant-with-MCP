import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import githubRoutes from './server/routes/github.routes.js';
import reviewRoutes from './server/routes/review.routes.js';
import userRoutes from './server/routes/user.routes.js';
import { config } from './server/config/config.js';
import { authMiddleware } from './server/middleware/auth.js';

const app = express();
const PORT = config.server.port;

mongoose.connect(process.env.CONNECTION_STRING, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
});

process.on('unhandledRejection', (error) => {
  console.error('Unhandled Rejection:', error);
});

app.use(cors(config.cors));
app.use(express.json());

app.use('/api/github', authMiddleware, githubRoutes);
app.use('/api/review', authMiddleware, reviewRoutes);
app.use('/api/v1/users', userRoutes);

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    error: err.message || 'Something went wrong!'
  });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('- GET /health');
  console.log('- GET /api/github/:owner/:repo/issues');
  console.log('- GET /api/review/:owner/:repo/file?path=filepath');
});

server.on('error', (error) => {
  console.error('Server error:', error);
});

process.on('SIGTERM', () => {
  console.log('Received SIGTERM. Performing graceful shutdown...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
