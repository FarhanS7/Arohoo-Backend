import { Request, Response, Router } from 'express';
import { CreateTenantWithAdminService } from '../../application/tenant/CreateTenantWithAdminService';
import { authMiddleware, requireRole } from '../../shared/authMiddleware';

const router = Router();
const createTenantService = new CreateTenantWithAdminService();

// POST /tenants
// Protected: Only SUPER_ADMIN can create tenants
router.post(
  '/',
  authMiddleware,
  requireRole(['SUPER_ADMIN']),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { name, slug, adminEmail, adminPassword } = req.body;

      if (!name || !slug || !adminEmail || !adminPassword) {
        res.status(400).json({ error: 'name, slug, adminEmail, and adminPassword are required' });
        return;
      }

      const result = await createTenantService.execute({
        tenantName: name,
        tenantSlug: slug,
        adminEmail,
        adminPasswordFlat: adminPassword,
      });

      res.status(201).json({
        message: 'Tenant and Admin created successfully',
        tenant: result.tenant,
        admin: {
          id: result.admin.id,
          email: result.admin.email,
          role: result.admin.role,
        },
      });
    } catch (err: any) {
      if (err.message?.includes('Unique constraint failed on the fields: (`slug`)')) {
        res.status(409).json({ error: 'Tenant slug already exists' });
        return;
      }
      console.error('Create tenant error:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
