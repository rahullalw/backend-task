import User from '../models/user.js';
import { getCache, setCache, deleteCache, CACHE_KEYS, CACHE_TTL } from '../utils/cache.js';

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const cacheKey = CACHE_KEYS.userProfile(userId);
    
    const cachedUser = await getCache(cacheKey);
    if (cachedUser) {
      // console.log(JSON.stringify(cachedUser, null, 2));
      return res.json({ user: cachedUser, cached: true });
    }
    
    // If not in cache, fetch from database
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const userData = {
      id: user._id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

    // Cache the result (Redis demonstration)
    await setCache(cacheKey, userData, CACHE_TTL.USER_PROFILE);

    res.json({ user: userData });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user profile', error: error.message });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json({ users, count: users.length });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching users', error: error.message });
  }
};

