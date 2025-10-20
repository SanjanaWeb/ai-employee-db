# ✅ Installation Checklist

Follow this checklist to ensure your AI-powered Employee Database is set up correctly.

## Prerequisites Check

- [ ] **Python 3.8+** installed
  ```bash
  python --version
  ```

- [ ] **Node.js 16+** installed
  ```bash
  node --version
  ```

- [ ] **MongoDB Atlas** account created
  - Sign up at: https://www.mongodb.com/cloud/atlas
  - Create a free M0 cluster

- [ ] **Git** installed (optional, for version control)

## Backend Setup

- [ ] Navigate to backend directory
  ```bash
  cd backend
  ```

- [ ] Create virtual environment
  ```bash
  python -m venv venv
  ```

- [ ] Activate virtual environment
  - **Windows**: `venv\Scripts\activate`
  - **Mac/Linux**: `source venv/bin/activate`

- [ ] Install Python dependencies
  ```bash
  pip install -r requirements.txt
  ```
  ⏱️ This may take 2-3 minutes

- [ ] Configure MongoDB connection
  - [ ] Get MongoDB Atlas connection string
  - [ ] Open `backend/.env`
  - [ ] Replace `<username>`, `<password>`, and cluster URL
  - [ ] Whitelist your IP in MongoDB Atlas

- [ ] Test backend startup
  ```bash
  python app.py
  ```
  - [ ] Should see "Loading Sentence-BERT model..."
  - [ ] Should see "Model loaded successfully!"
  - [ ] Should see "Running on http://0.0.0.0:5000"

- [ ] Test health endpoint
  - Open browser: http://localhost:5000/api/health
  - [ ] Should see: `{"status": "healthy", "message": "AI-powered Employee DB is running"}`

## Frontend Setup

- [ ] Open new terminal (keep backend running)

- [ ] Navigate to frontend directory
  ```bash
  cd frontend
  ```

- [ ] Install Node dependencies
  ```bash
  npm install
  ```
  ⏱️ This may take 1-2 minutes

- [ ] Start development server
  ```bash
  npm run dev
  ```
  - [ ] Should see "Local: http://localhost:3000"
  - [ ] Browser should open automatically

- [ ] Verify frontend loads
  - [ ] Page displays "AI-Powered Employee Database"
  - [ ] Search bar is visible
  - [ ] No console errors in browser DevTools

## Initial Data Setup

- [ ] Click **"Seed Sample Data"** button
- [ ] Should see success message
- [ ] 8 employee cards should appear

## Feature Testing

### Test CRUD Operations

- [ ] **Create**: Click "Add Employee" and fill form
  - [ ] New employee appears in grid

- [ ] **Read**: View all employees in card layout
  - [ ] All fields display correctly

- [ ] **Update**: Click edit icon on any employee
  - [ ] Form pre-fills with data
  - [ ] Changes save successfully

- [ ] **Delete**: Click delete icon on any employee
  - [ ] Confirmation dialog appears
  - [ ] Employee removed from grid

### Test AI Search

- [ ] **Date Query**: "employees who joined last year"
  - [ ] Results show employees from previous year
  - [ ] Query info displayed at top

- [ ] **Department Query**: "engineers"
  - [ ] Results show engineering employees
  - [ ] Relevant matches displayed

- [ ] **Position Query**: "managers"
  - [ ] Results show manager positions
  - [ ] Semantic matching works

- [ ] **Combined Query**: "senior developers in engineering"
  - [ ] Results filtered correctly
  - [ ] Multiple criteria applied

- [ ] **Clear Search**: Click "Clear" button
  - [ ] All employees displayed again

## Troubleshooting Verification

### Backend Issues

- [ ] Virtual environment activated?
  - Look for `(venv)` in terminal prompt

- [ ] All dependencies installed?
  ```bash
  pip list
  ```
  - Should see flask, pymongo, sentence-transformers, etc.

- [ ] MongoDB connection working?
  - Check `.env` file has correct URI
  - Verify IP whitelisted in MongoDB Atlas
  - Test connection in MongoDB Compass (optional)

- [ ] Port 5000 available?
  - Close other applications using port 5000
  - Or change PORT in `.env`

### Frontend Issues

- [ ] Node modules installed?
  - Check `node_modules` folder exists
  - Try: `rm -rf node_modules && npm install`

- [ ] Backend running?
  - Verify http://localhost:5000/api/health works

- [ ] Port 3000 available?
  - Close other applications using port 3000
  - Or change port in `vite.config.js`

- [ ] Browser console clean?
  - Press F12 to open DevTools
  - Check for CORS or network errors

## Performance Check

- [ ] Backend startup time: ~2-3 seconds
- [ ] Frontend load time: ~1-2 seconds
- [ ] Search response time: <1 second
- [ ] CRUD operations: <500ms
- [ ] No memory leaks or errors

## Documentation Review

- [ ] Read **README.md** for full documentation
- [ ] Review **FEATURES.md** for feature details
- [ ] Check **ARCHITECTURE.md** for system design
- [ ] Bookmark **QUICKSTART.md** for quick reference

## Production Readiness (Optional)

- [ ] Environment variables secured
- [ ] MongoDB production cluster configured
- [ ] Frontend built for production: `npm run build`
- [ ] Backend configured with Gunicorn/uWSGI
- [ ] CORS configured for production domain
- [ ] Error logging implemented
- [ ] Monitoring setup

## Final Verification

- [ ] Both servers running without errors
- [ ] All CRUD operations working
- [ ] AI search returning relevant results
- [ ] UI responsive on different screen sizes
- [ ] No console errors or warnings
- [ ] Sample data displays correctly

## Success Criteria

✅ **Your installation is successful if:**

1. Backend runs on http://localhost:5000
2. Frontend runs on http://localhost:3000
3. You can seed sample data
4. You can add, edit, and delete employees
5. AI search returns relevant results
6. UI is responsive and error-free

## Next Steps

Once everything is checked:

1. ⭐ Explore all AI search capabilities
2. 🎨 Customize the UI to your needs
3. 📊 Add your own employee data
4. 🚀 Deploy to production (optional)
5. 🔧 Extend with additional features

## Need Help?

- Check **README.md** troubleshooting section
- Review error messages in terminal
- Verify all prerequisites are met
- Check MongoDB Atlas connection
- Ensure ports 3000 and 5000 are available

---

**Congratulations! 🎉 Your AI-powered Employee Database is ready to use!**

**Estimated Total Setup Time: 10-15 minutes**
