import { PrismaClient } from '@prisma/client';
import { PrismaLoanRepository } from './repositories/prisma-loan.repository';
import { LoanService } from './services/loan.service';

const prisma = new PrismaClient();
const loanRepository = new PrismaLoanRepository(prisma);

export const loanService = new LoanService(loanRepository);
