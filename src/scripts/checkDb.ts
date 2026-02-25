import prisma from '../infrastructure/prisma/prismaClient';

async function checkDatabase() {
  try {
    const tenants = await prisma.tenant.findMany();
    const users = await prisma.user.findMany({
      include: { tenant: true }
    });

    console.log('--- Tenants ---');
    console.table(tenants.map(t => ({ id: t.id, name: t.name, slug: t.slug })));

    console.log('\n--- Users ---');
    console.table(users.map(u => ({ 
      id: u.id, 
      email: u.email, 
      role: u.role, 
      tenantId: u.tenantId,
      tenantName: u.tenant?.name || 'N/A'
    })));
  } catch (err) {
    console.error('Database check failed:', err);
  } finally {
    await prisma.$disconnect();
  }
}

checkDatabase();
