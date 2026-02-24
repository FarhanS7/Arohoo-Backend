import bcrypt from 'bcrypt';
import { UserFactory } from '../../domain/identity/UserFactory';
import { TenantFactory } from '../../domain/tenant/TenantFactory';
import prisma from '../../infrastructure/prisma/prismaClient';

export class CreateTenantWithAdminService {
  async execute(data: {
    tenantName: string;
    tenantSlug: string;
    adminEmail: string;
    adminPasswordFlat: string;
  }) {
    const passwordHash = await bcrypt.hash(data.adminPasswordFlat, 12);
    
    return await prisma.$transaction(async (tx) => {
      // 1. Create Tenant
      const tenantEntity = TenantFactory.create({
        name: data.tenantName,
        slug: data.tenantSlug
      });

      const tenant = await tx.tenant.create({
        data: {
          id: tenantEntity.id,
          name: tenantEntity.name,
          slug: tenantEntity.slug,
          isActive: tenantEntity.isActive
        }
      });

      // 2. Create Admin User for this Tenant
      const adminEntity = UserFactory.create({
        tenantId: tenant.id,
        email: data.adminEmail,
        passwordHash: passwordHash,
        role: 'ADMIN'
      });

      const admin = await tx.user.create({
        data: {
          id: adminEntity.id,
          tenantId: adminEntity.tenantId as string, // Cast for Prisma compatibility
          email: adminEntity.email.value,
          passwordHash: adminEntity.passwordHash.value,
          role: adminEntity.role,
          isActive: adminEntity.isActive
        }
      });

      return { tenant, admin };
    });
  }
}
