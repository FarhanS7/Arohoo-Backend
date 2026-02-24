import { v4 as uuidv4 } from 'uuid';
import { User } from './User';

export class UserFactory {
  static create({ tenantId, email, passwordHash, role }: {
    tenantId: string | null;
    email: string;
    passwordHash: string;
    role: string;
  }): User {
    const now = new Date();
    return new User({
      id: uuidv4(),
      tenantId,
      email,
      passwordHash,
      role,
      isActive: true,
      createdAt: now,
      updatedAt: now
    });
  }
}
