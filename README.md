# Arohoo Backend

Multi-tenant, event-driven e-commerce platform backend.

## Architecture
Modular Monolith (Domain-First)

## Stack
- Node.js & TypeScript
- Express.js
- Prisma (PostgreSQL)
- Redis
- Kafka
- Docker

## Getting Started

### Prerequisites
- Node.js v20+
- Docker & Docker Compose

### Setup
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   ```bash
   cp .env.example .env # When available
   ```
4. Start infrastructure:
   ```bash
   docker-compose up -d
   ```
5. Run migrations:
   ```bash
   npx prisma migrate dev
   ```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```
