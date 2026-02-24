import bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { UserFactory } from '../domain/identity/UserFactory';
import prisma from '../infrastructure/prisma/prismaClient';

dotenv.config();

async function createSuperAdmin() {
  const email = process.argv[2] || 'superadmin@arohoo.com';
  const password = process.argv[3] || 'Arohoo@2026';

  console.log(`🚀 Creating Super Admin: ${email}...`);

  // Use { equals: null } for type-safe NULL check in Prisma
  const existing = await prisma.user.findFirst({
    where: { 
      email, 
      tenantId: { equals: null } as any 
    }
  });

  if (existing) {
    console.log('❌ Super Admin already exists!');
    process.exit(0);
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const userEntity = UserFactory.create({
    tenantId: null,
    email,
    passwordHash,
    role: 'SUPER_ADMIN'
  });

  await prisma.user.create({
    data: {
      id: userEntity.id,
      tenantId: userEntity.tenantId as any,
      email: userEntity.email.value,
      passwordHash: userEntity.passwordHash.value,
      role: userEntity.role,
      isActive: userEntity.isActive
    }
  });

  console.log('✅ Super Admin created successfully!');
  console.log(`Email: ${email}`);
  console.log(`Password: ${password}`);
}

createSuperAdmin()
  .catch((e) => {
    console.error('❌ Error creating Super Admin:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
