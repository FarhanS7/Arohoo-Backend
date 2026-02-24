import { Tenant } from '../../domain/tenant/Tenant';
import prisma from '../prisma/prismaClient';

export class TenantRepository {
  async findBySlug(slug: string): Promise<Tenant | null> {
    const record = await prisma.tenant.findUnique({ where: { slug } });
    if (!record) return null;

    return new Tenant({
      id: record.id,
      name: record.name,
      slug: record.slug,
      isActive: record.isActive,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  async findById(id: string): Promise<Tenant | null> {
    const record = await prisma.tenant.findUnique({ where: { id } });
    if (!record) return null;

    return new Tenant({
      id: record.id,
      name: record.name,
      slug: record.slug,
      isActive: record.isActive,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    });
  }

  async save(tenant: Tenant): Promise<void> {
    await prisma.tenant.upsert({
      where: { id: tenant.id },
      update: {
        name: tenant.name,
        slug: tenant.slug,
        isActive: tenant.isActive,
      },
      create: {
        id: tenant.id,
        name: tenant.name,
        slug: tenant.slug,
        isActive: tenant.isActive,
      },
    });
  }
}
