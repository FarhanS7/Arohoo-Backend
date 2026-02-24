import { User } from '../../domain/identity/User';
import prisma from '../prisma/prismaClient';

export class UserRepository {
  async findByEmail(email: string, tenantId: string): Promise<User | null> {
    const record = await prisma.user.findUnique({
      where: {
        tenantId_email: {
          tenantId,
          email,
        },
      },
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

  async save(user: User): Promise<void> {
    await prisma.user.upsert({
      where: { id: user.id },
      update: {
        email: user.email.value,
        passwordHash: user.passwordHash.value,
        role: user.role,
        isActive: user.isActive,
      },
      create: {
        id: user.id,
        tenantId: user.tenantId,
        email: user.email.value,
        passwordHash: user.passwordHash.value,
        role: user.role,
        isActive: user.isActive,
      },
    });
  }
}
