# Property Management Backend API

Node.js + Express + TypeScript backend for Property Management System.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file:
   ```env
   PORT=5000
   NODE_ENV=development
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   CORS_ORIGIN=http://localhost:3000
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

## Project Structure

```
backend/
├── src/
│   ├── config/         # Configuration files (database, env)
│   ├── controllers/    # Request handlers
│   ├── middleware/     # Express middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── services/       # Business logic
│   ├── types/          # TypeScript types
│   ├── utils/          # Utility functions
│   ├── validators/     # Input validation
│   └── index.ts        # Application entry point
├── tests/              # Tests
└── dist/               # Compiled JavaScript (generated)
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

