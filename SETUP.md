# How to Run the Project

## Prerequisites
- Node.js 18+ installed
- npm (comes with Node.js)
- A Supabase account and project with the database schema already set up

## Step-by-Step Setup

### 1. Install Backend Dependencies

Open a terminal in the project root and run:

```bash
cd backend
npm install
```

### 2. Set Up Backend Environment Variables

Create a `.env` file in the `backend` folder:

```bash
# In backend/.env
PORT=5000
NODE_ENV=development
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
CORS_ORIGIN=http://localhost:3000
```

**How to get Supabase credentials:**
1. Go to your [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to Settings → API
4. Copy:
   - **Project URL** → `SUPABASE_URL`
   - **anon/public key** → `SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

### 3. Run the Backend Server

```bash
# Still in backend folder
npm run dev
```

You should see:
```
🚀 Server running on port 5000
📡 Environment: development
```

The backend API is now running at `http://localhost:5000`

**Test it:** Open `http://localhost:5000/health` in your browser - you should see `{"status":"ok","timestamp":"..."}`

### 4. Install Frontend Dependencies

Open a **new terminal** (keep the backend running) and run:

```bash
cd frontend
npm install
```

### 5. Set Up Frontend Environment Variables

Create a `.env` file in the `frontend` folder:

```bash
# In frontend/.env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_API_URL=http://localhost:5000
```

Use the same Supabase URL and anon key from step 2.

### 6. Run the Frontend Development Server

```bash
# Still in frontend folder
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

Open `http://localhost:3000` in your browser - you should see the Property Management System homepage!

## Testing the API

You can test the API endpoints using:

### Browser
- Health check: `http://localhost:5000/health`
- All landlords: `http://localhost:5000/api/landlords`

### cURL
```bash
# Get all landlords
curl http://localhost:5000/api/landlords

# Create a landlord
curl -X POST http://localhost:5000/api/landlords \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","phone":"555-1234"}'
```

### Postman / Insomnia
- Create a new request
- Method: GET/POST/etc.
- URL: `http://localhost:5000/api/landlords`
- For POST requests, add JSON body in the request

## Troubleshooting

### Backend won't start
- ✅ Check that Node.js 18+ is installed: `node --version`
- ✅ Make sure all dependencies are installed: `npm install`
- ✅ Verify `.env` file exists and has correct Supabase credentials
- ✅ Check if port 5000 is already in use

### Frontend won't start
- ✅ Check that backend is running first
- ✅ Verify `.env` file exists in `frontend` folder
- ✅ Make sure all dependencies are installed: `npm install`

### Database connection errors
- ✅ Verify Supabase URL and keys are correct in `.env` files
- ✅ Check that your database schema matches the one you provided
- ✅ Ensure your Supabase project is active

### Port already in use
- Change `PORT=5000` in `backend/.env` to a different port (e.g., `5001`)
- Update `VITE_API_URL` in `frontend/.env` to match the new port

## Next Steps

Once everything is running:
1. Test the API endpoints
2. Start building your React components
3. Connect frontend to backend API
4. Add authentication (Supabase Auth)
5. Build out your features!

