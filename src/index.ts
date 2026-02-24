import * as dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import authRoutes from './presentation/auth/authRoutes';
import tenantRoutes from './presentation/tenant/tenantRoutes';

const app = express();
const port = process.env.PORT || 3000;

// CORS middleware
app.use((req, res, next) => {
  const origin = req.headers.origin;
  
  // In development, allow localhost and local IP addresses
  const isDevelopment = process.env.NODE_ENV !== 'production';
  const isAllowedOrigin = origin && (
    origin.startsWith('http://localhost') ||
    origin.startsWith('http://127.0.0.1') ||
    origin.startsWith('http://10.') || // Local network IP range
    origin === process.env.FRONTEND_URL
  );

  if (origin && (isDevelopment || isAllowedOrigin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

app.use(express.json());

// Routes
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Arohoo Backend is running' });
});

app.use('/auth', authRoutes);
app.use('/tenants', tenantRoutes);

app.listen(port, () => {
  console.log(`[server]: Server is running at http://localhost:${port}`);
});


