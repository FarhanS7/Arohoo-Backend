import { v4 as uuidv4 } from 'uuid';
import prisma from '../infrastructure/prisma/prismaClient';

async function seedDefaultTenant() {
  const slug = 'default-tenant';
  const name = 'Default Test Tenant';

  console.log(`🌱 Seeding default tenant: ${name} (${slug})...`);

  try {
    const existing = await prisma.tenant.findUnique({
      where: { slug }
    });

    if (existing) {
      console.log('✅ Default tenant already exists!');
      return;
    }

    const tenant = await prisma.tenant.create({
      data: {
        id: uuidv4(),
        name,
        slug,
        isActive: true
      }
    });

    console.log('✅ Default tenant created successfully!');
    console.log(`Tenant ID to use for registration: ${tenant.id}`);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
  } finally {
    await prisma.$disconnect();
  }
}

seedDefaultTenant();
