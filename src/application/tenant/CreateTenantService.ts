import { TenantFactory } from '../../domain/tenant/TenantFactory';
import { TenantRepository } from '../../infrastructure/repositories/TenantRepository';

export class CreateTenantService {
  constructor(private tenantRepo: TenantRepository) {}

  async execute(data: { name: string; slug: string }) {
    const existing = await this.tenantRepo.findBySlug(data.slug);
    if (existing) {
      throw new Error('Tenant slug already exists');
    }

    const tenant = TenantFactory.create({
      name: data.name,
      slug: data.slug
    });

    await this.tenantRepo.save(tenant);
    return tenant;
  }
}
