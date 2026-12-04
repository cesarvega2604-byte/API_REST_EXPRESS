import { ICreateLoanDTO } from '../dtos/loan.dto';
import { Loan, LoanFilters, LoanRepository, LoanStatus } from './loan.repository';

export class InMemoryLoanRepository implements LoanRepository {
  private loans: Loan[] = [];
  private sequence = 1;

  public async create(input: ICreateLoanDTO): Promise<Loan> {
    const loan: Loan = {
      id: String(this.sequence++),
      ...input,
      estado: 'PENDIENTE_APROBACION',
      createdAt: new Date().toISOString(),
      acceptedAt: null
    };
    this.loans.push(loan);
    return loan;
  }

  public async findAll(filters: LoanFilters = {}): Promise<Loan[]> {
    return this.loans.filter((loan) => {
      if (filters.roomId && loan.roomId !== filters.roomId) return false;
      if (filters.instructorId && loan.instructorId !== filters.instructorId) return false;
      if (filters.guardaId && loan.guardaId !== filters.guardaId) return false;
      return true;
    });
  }

  public async findById(id: string): Promise<Loan | null> {
    return this.loans.find((loan) => loan.id === id) ?? null;
  }

  public async updateStatus(
    id: string,
    expectedStatus: LoanStatus,
    status: LoanStatus
  ): Promise<Loan | null> {
    const loan = this.loans.find((item) => item.id === id);
    if (!loan || loan.estado !== expectedStatus) {
      return null;
    }
    loan.estado = status;
    loan.acceptedAt = status === 'APROBADO_Y_FIRMADO' ? new Date().toISOString() : loan.acceptedAt;
    return loan;
  }

  public async isActiveInstructor(_id: string): Promise<boolean> {
    return true;
  }
}
