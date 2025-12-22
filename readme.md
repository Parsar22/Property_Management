Property Management System
==========================

Overview
--------
This repository contains the source code for a **Property Management System**.  
The application is intended to help users manage properties, tenants, leases, payments, and related operational tasks in an organized way.

Features (Planned / Typical)
----------------------------
- **Renter-facing features**:
  - Secure portal for renters to **view and pay bills** (e.g., rent, utilities, fees).
  - Ability to **sign leases and documents electronically**.
  - Submit and track **maintenance requests** with status updates.
  - View **payment history**, upcoming charges, and lease details.
  - Update **contact information** and communication preferences.

- **Landlord / manager-facing features**:
  - **Property management**: Store and track property details (addresses, units, ownership).
  - **Tenant records**: Maintain tenant information and contact details.
  - Create, manage, and track **lease agreements and documents**.
  - **Payments and invoices**: Track rent payments, invoices, balances, and delinquencies.
  - **Maintenance management**: View, assign, and track maintenance work orders.
  - **Reporting and dashboards**: Generate summaries of income, occupancy, and operations.

Project Structure
-----------------
```
Property_Management/
├── backend/                 # Node.js backend application
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── services/       # Business logic
│   │   ├── types/          # TypeScript types
│   │   ├── utils/          # Utility functions
│   │   └── validators/     # Input validation
│   ├── tests/              # Backend tests
│   └── scripts/            # Backend scripts
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── assets/         # Images, styles, etc.
│   │   ├── components/     # React components
│   │   ├── context/        # React Context providers
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service calls
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   ├── public/             # Static assets
│   └── tests/              # Frontend tests
├── database/               # Database-related files
│   ├── migrations/         # Database migrations
│   ├── seeds/              # Seed data
│   ├── schemas/            # Database schemas
│   └── scripts/            # Database scripts
├── docs/                   # Documentation
├── scripts/                # Project-wide scripts
├── config/                 # Shared configuration
├── tests/                  # Integration tests
├── .github/
│   └── workflows/          # GitHub Actions workflows
└── ci/                     # CI/CD configuration files
```

Tech Stack
----------
- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express + TypeScript
- **Database**: PostgreSQL (Supabase)
- **Deployment**: Vercel (Frontend) + Railway/Render (Backend)

Prerequisites
-------------
- Node.js 18+ and npm
- Git
- A Supabase account and project

Getting Started
---------------

> 📖 **Quick Setup Guide:** See [SETUP.md](./SETUP.md) for detailed step-by-step instructions on how to run the project.

### 1. Clone the Repository
```bash
git clone <repository-url>
cd Property_Management
```

### 2. Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   NODE_ENV=development
   SUPABASE_URL=your_supabase_project_url
   SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   CORS_ORIGIN=http://localhost:3000
   ```
   Get these values from your [Supabase Dashboard](https://supabase.com/dashboard/project/_/settings/api)

4. **Run development server:**
   ```bash
   npm run dev
   ```
   The backend will be available at `http://localhost:5000`

### 3. Frontend Setup

1. **Navigate to frontend directory (in a new terminal):**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_API_URL=http://localhost:5000
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```
   The frontend will be available at `http://localhost:3000`

### 4. Available Scripts

**Backend:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

**Frontend:**
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

Contributing
------------
1. Create a new branch for your feature or bug fix.
2. Make your changes and add tests if applicable.
3. Open a pull request with a clear description of your changes.

Figma
------------
[Link](https://www.figma.com/board/TbeuoViqnIk6McAMeS3Y2U/Property_Management?node-id=0-1&p=f&t=IFKvbrbAh1ACtZ1K-0)

Database
------------
[Link](https://supabase.com/dashboard/org/urufxbxnaymhdvmxjvhd)

Deployment & Hosting
--------------------
Recommended setup for easy CI/CD and deployment:

- **Frontend (React)**: [Vercel](https://vercel.com) - Zero-config deployments, automatic CI/CD from GitHub
- **Backend (Node.js)**: [Railway](https://railway.app) or [Render](https://render.com) - Simple deployment, GitHub integration
- **Database**: Supabase (PostgreSQL) - Managed database service

**Why this setup?**
- ✅ Automatic deployments from GitHub (push to main = deploy)
- ✅ Preview deployments for pull requests
- ✅ Minimal configuration required
- ✅ Free tiers available
- ✅ Built-in monitoring and logs
- ✅ Much simpler than Kubernetes for most use cases

### Deploying to Vercel (Frontend)

1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Set the **Root Directory** to `frontend`
3. Add environment variables in Vercel dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL` (your backend URL)
4. Deploy! Vercel will automatically deploy on every push to main

### Deploying to Railway (Backend)

1. Connect your GitHub repository to [Railway](https://railway.app)
2. Create a new project and select your repository
3. Set the **Root Directory** to `backend` (or use the `railway.json` config)
4. Add environment variables in Railway dashboard:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `NODE_ENV=production`
   - `CORS_ORIGIN` (your Vercel frontend URL)
5. Railway will automatically detect Node.js and deploy

### Deploying to Render (Backend Alternative)

1. Connect your GitHub repository to [Render](https://render.com)
2. Create a new Web Service
3. Use the `render.yaml` configuration file or set manually:
   - Build Command: `cd backend && npm install && npm run build`
   - Start Command: `cd backend && npm start`
4. Add environment variables in Render dashboard
5. Deploy!

**Alternative options:**
- Kubernetes (AKS/EKS) - More complex but provides enterprise-scale features
- Netlify (frontend) + AWS/Railway (backend)
- All-in-one: Railway or Render can host both frontend and backend