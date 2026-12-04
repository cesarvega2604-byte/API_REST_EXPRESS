import { PrismaClient } from '@prisma/client';
import { PrismaUserRepository } from './repositories/prisma-user.repository';
import { AuthService } from './services/auth.service';

const prisma = new PrismaClient();
const userRepository = new PrismaUserRepository(prisma);

export const authService = new AuthService(userRepository);
