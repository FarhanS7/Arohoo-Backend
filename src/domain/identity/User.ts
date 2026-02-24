export class User {
  readonly id: string;
  readonly tenantId: string | null;
  public email: { value: string };
  public passwordHash: { value: string };
  public role: string;
  public isActive: boolean;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(data: {
    id: string;
    tenantId: string | null;
    email: string;
    passwordHash: string;
    role: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }) {
    this.id = data.id;
    this.tenantId = data.tenantId;
    this.email = { value: data.email };
    this.passwordHash = { value: data.passwordHash };
    this.role = data.role;
    this.isActive = data.isActive;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
  }
}
