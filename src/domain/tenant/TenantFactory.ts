import { v4 as uuidv4 } from 'uuid';
import { Tenant } from './Tenant';

export class TenantFactory {
  static create({ name, slug }: { name: string; slug: string }): Tenant {
    const now = new Date();
    return new Tenant({
      id: uuidv4(),
      name,
      slug,
      isActive: true,
      createdAt: now,
      updatedAt: now
    });
  }
}
