import bcrypt from 'bcrypt';
import { Request, Response, Router } from 'express';
import jwt from 'jsonwebtoken';
import { RegisterUserService } from '../../application/identity/RegisterUserService';
import { UserRepository } from '../../infrastructure/repositories/UserRepository';

const router = Router();
const userRepo = new UserRepository();
const registerService = new RegisterUserService(userRepo);

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES_IN = '7d';

// POST /auth/register
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      res.status(400).json({ error: 'email, password, and role are required' });
      return;
    }

    const validRoles = ['ADMIN', 'MERCHANT', 'CUSTOMER'];
    if (!validRoles.includes(role.toUpperCase())) {
      res.status(400).json({ error: `role must be one of: ${validRoles.join(', ')}` });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 12);

    const user = await registerService.execute({
      email,
      passwordHash,
      role: role.toUpperCase(),
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        tenantId: user.tenantId,
        email: user.email.value,
        role: user.role,
      },
    });
  } catch (err: any) {
    if (err.message === 'User already exists') {
      res.status(409).json({ error: err.message });
      return;
    }
    if (err.message === 'Tenant not found') {
      res.status(400).json({ error: 'The provided Tenant ID is invalid' });
      return;
    }
    console.error('Register error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /auth/login
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ error: 'Email and password are required' });
      return;
    }

    const user = await userRepo.findByEmail(email);

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    if (!user.isActive) {
      res.status(403).json({ error: 'Account is deactivated' });
      return;
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash.value);

    if (!isPasswordValid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      {
        userId: user.id,
        tenantId: user.tenantId,
        role: user.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        tenantId: user.tenantId,
        email: user.email.value,
        role: user.role,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
