import express from 'express';
import { authenticate, authorize } from '../middleware/auth.js';
import { getUsers, getUserProfile } from '../controllers/user.js';

const router = express.Router();

// Get user profile (protected route - requires authentication)
router.get('/profile', authenticate, getUserProfile);

// Get all users (admin only)
router.get('/', authenticate, authorize('admin'), getUsers);

export default router;

