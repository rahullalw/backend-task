import { redisClient } from '../config/redis.js';

const CACHE_TTL = {
  USER_PROFILE: 3600,
};

export const getCache = async (key) => {
  try {
    if (!redisClient.isOpen) return null;
    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Cache get error:', error.message);
    return null;
  }
};

export const setCache = async (key, value, ttl = 3600) => {
  try {
    if (!redisClient.isOpen) return false;
    await redisClient.set(key, JSON.stringify(value), { EX: ttl });
    return true;
  } catch (error) {
    console.error('Cache set error:', error.message);
    return false;
  }
};

export const deleteCache = async (key) => {
  try {
    if (!redisClient.isOpen) return false;
    await redisClient.del(key);
    return true;
  } catch (error) {
    console.error('Cache delete error:', error.message);
    return false;
  }
};

export const CACHE_KEYS = {
  userProfile: (userId) => `user:profile:${userId}`,
};

export { CACHE_TTL };

