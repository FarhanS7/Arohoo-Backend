import { UserFactory } from '../../domain/identity/UserFactory';
import { UserRepository } from '../../infrastructure/repositories/UserRepository';

export class RegisterUserService {
  constructor(private userRepo: UserRepository) {}

  async execute({ email, passwordHash, role }: {
    email: string;
    passwordHash: string;
    role: string;
  }) {
    const existing = await this.userRepo.findByEmail(email);
    if (existing) {
      throw new Error('User already exists');
    }

    const user = UserFactory.create({ tenantId: null, email, passwordHash, role });
    await this.userRepo.save(user);

    return user;
  }
}
