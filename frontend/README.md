# Property Management Frontend

React + TypeScript + Vite frontend for Property Management System.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables (choose one method):

   **Option A: `.env` file (Recommended for local development)**
   Create a `.env` file in the `frontend` directory:
   do this its easier and you wont have to set these vars later
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_API_URL=http://localhost:5000
   ```

   **Option B: System environment variables**
   You can also set them as system environment variables. Vite will pick them up automatically.
   - Windows (PowerShell): `$env:VITE_SUPABASE_URL="..."`
   - Windows (CMD): `set VITE_SUPABASE_URL=...`
   - Linux/Mac: `export VITE_SUPABASE_URL="..."`

3. Run development server:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:3000`

## Project Structure

```
frontend/
├── src/
│   ├── assets/         # Images, styles, etc.
│   ├── components/     # React components
│   ├── config/         # Configuration (Supabase client)
│   ├── context/        # React Context providers
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── services/       # API service calls
│   ├── types/          # TypeScript types
│   ├── utils/          # Utility functions
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Application entry point
├── public/             # Static assets
└── dist/               # Built files (generated)
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

