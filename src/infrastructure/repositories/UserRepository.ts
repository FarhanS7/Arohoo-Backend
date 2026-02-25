import { User } from '../../domain/identity/User';
import prisma from '../prisma/prismaClient';

export class UserRepository {
  async findByEmail(email: string, tenantId?: string | null): Promise<User | null> {
    // If tenantId is provided, we search within that tenant.
    // If not provided (or explicit null), we search globally for that email.
    // Since we are moving to a model where email is likely unique globally or we 
    // want to allow login without tenant context, we favor findFirst on email.
    
    const whereClause: any = { email };
    
    if (tenantId !== undefined) {
      whereClause.tenantId = tenantId;
    }

    const record = await prisma.user.findFirst({
      where: whereClause,
    });

    if (!record) return null;

    return new User({
      id: record.id,
      tenantId: record.tenantId,
      email: record.email,
      passwordHash: record.passwordHash,
      role: record.role,
      isActive: record.isActive,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  async findGlobalByEmail(email: string): Promise<User | null> {
    return this.findByEmail(email, null);
  }

  async save(user: User): Promise<void> {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {
        email: user.email.value,
        passwordHash: user.passwordHash.value,
        role: user.role,
        isActive: user.isActive,
        tenantId: user.tenantId as any,
      },
      create: {
        id: user.id,
        tenantId: user.tenantId as any,
        email: user.email.value,
        passwordHash: user.passwordHash.value,
        role: user.role,
        isActive: user.isActive,
      },
    });
  }
}
