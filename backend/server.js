import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';
import connectDB from './config/database.js';
import { connectRedis } from './config/redis.js';
import { globalRateLimiter } from './middleware/rateLimiter.js';
import { seedAdmin } from './utils/seedAdmin.js';
import authRoutes from './routes/auth.js';
import userRoutes from './routes/user.js';
import noteRoutes from './routes/note.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global rate limiting
app.use('/api', globalRateLimiter);

// Connect to database and redis
connectDB();
connectRedis();

// Seed admin user when database is connected
import mongoose from 'mongoose';
mongoose.connection.once('open', async () => {
  await seedAdmin();
});

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Backend Task API Documentation',
}));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/notes', noteRoutes);

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

