# 🚀 Quick Start Guide

Get your AI-powered Employee Database up and running in 5 minutes!

## Step 1: MongoDB Setup (2 minutes)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Create a new cluster (free tier M0)
4. Click "Connect" → "Connect your application"
5. Copy your connection string
6. Update `backend/.env` with your connection string

## Step 2: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate it (Windows)
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
python app.py
```

✅ Backend running at `http://localhost:5000`

## Step 3: Frontend Setup (1 minute)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Run the dev server
npm run dev
```

✅ Frontend running at `http://localhost:3000`

## Step 4: Test It Out!

1. Open `http://localhost:3000` in your browser
2. Click **"Seed Sample Data"** to add 8 sample employees
3. Try these AI searches:
   - "employees who joined last year"
   - "senior developers"
   - "managers in engineering"

## 🎉 That's It!

You now have a fully functional AI-powered employee database!

## Common Issues

**Backend won't start?**
- Make sure virtual environment is activated
- Check MongoDB connection string in `.env`

**Frontend won't start?**
- Delete `node_modules` and run `npm install` again
- Make sure Node.js 16+ is installed

**Can't connect to backend?**
- Ensure backend is running on port 5000
- Check for CORS errors in browser console

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Explore the AI search capabilities
- Add your own employees
- Customize the UI to your needs

---

**Need help?** Check the troubleshooting section in README.md
