import { db } from './base';
import { User } from '../types';

// REPOSITORY LAYER
// Handles database operations for Users

export const userRepository = {
  // prisma.user.findUnique({ where: { email } })
  findByEmail: async (email: string): Promise<User | null> => {
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return db.users.find(u => u.email === email) || null;
  },

  // prisma.user.create()
  create: async (data: Omit<User, 'id' | 'createdAt'>): Promise<User> => {
    await new Promise(resolve => setTimeout(resolve, 300));
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      ...data
    };
    db.users.push(newUser);
    return newUser;
  }
};
