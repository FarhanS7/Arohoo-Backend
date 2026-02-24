import { User } from '../../domain/identity/User';
import prisma from '../prisma/prismaClient';

export class UserRepository {
  async findByEmail(email: string, tenantId: string | null): Promise<User | null> {
    const record = await prisma.user.findUnique({
      where: {
        tenantId_email: {
          tenantId: tenantId as string,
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

  async findGlobalByEmail(email: string): Promise<User | null> {
    const record = await prisma.user.findFirst({
      where: {
        email,
        tenantId: null as any,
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
