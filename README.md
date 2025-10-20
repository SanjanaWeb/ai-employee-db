# 🧠 AI-Powered Employee Database Management System

A full-stack web application featuring **natural language search** powered by Sentence-BERT AI model. Query your employee database using plain English instead of complex filters!

## 🎯 Features

- **AI-Powered Natural Language Search**: Search using queries like "employees who joined last year" or "senior developers in engineering"
- **Semantic Search**: Sentence-BERT embeddings for intelligent employee matching
- **Full CRUD Operations**: Create, Read, Update, and Delete employees
- **Modern UI**: Beautiful, responsive interface built with React and Tailwind CSS
- **Real-time Updates**: Instant feedback on all operations
- **Sample Data Seeding**: Quick setup with pre-populated employee data

## 🧩 Tech Stack

### Backend
- **Flask** - Python web framework
- **MongoDB Atlas** - Cloud database
- **Sentence-BERT** - AI model for semantic search (all-MiniLM-L6-v2)
- **PyMongo** - MongoDB driver
- **Flask-CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Lucide React** - Beautiful icon library

## 📦 Project Structure

```
employee-db-system/
├── backend/
│   ├── app.py              # Flask application with AI search
│   ├── requirements.txt    # Python dependencies
│   └── .env               # Environment variables
└── frontend/
    ├── package.json        # Node dependencies
    ├── vite.config.js     # Vite configuration
    ├── tailwind.config.js # Tailwind configuration
    ├── postcss.config.js  # PostCSS configuration
    ├── index.html         # HTML entry point
    └── scr/
        ├── main.jsx           # React entry point
        ├── App.jsx            # Main App component
        ├── index.css          # Global styles
        ├── services/
        │   └── api.js         # API service layer
        └── components/
            └── EmployeeList.jsx  # Main employee component
```

## 🚀 Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB Atlas account (free tier works!)

### Backend Setup

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment**:
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - Mac/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Configure MongoDB**:
   - Create a free MongoDB Atlas cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
   - Get your connection string
   - Update `.env` file with your MongoDB URI:
     ```
     MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/employee_db?retryWrites=true&w=majority
     ```

6. **Run the backend**:
   ```bash
   python app.py
   ```
   
   The backend will start on `http://localhost:5000`
   
   **Note**: First run will download the Sentence-BERT model (~80MB), which may take a minute.

### Frontend Setup

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   
   The frontend will start on `http://localhost:3000`

## 🎮 Usage Guide

### 1. Seed Sample Data
Click the **"Seed Sample Data"** button to populate the database with 8 sample employees.

### 2. Natural Language Search Examples

Try these AI-powered queries:

- **Date-based queries**:
  - "employees who joined last year"
  - "employees who joined in 2023"
  - "joined this year"

- **Department queries**:
  - "engineers"
  - "people in sales"
  - "marketing team"

- **Position queries**:
  - "managers"
  - "senior developers"
  - "junior employees"

- **Salary queries**:
  - "salary greater than 90000"
  - "employees earning more than 85000"

- **Combined queries**:
  - "senior developers in engineering"
  - "managers who joined last year"

### 3. CRUD Operations

- **Add Employee**: Click "Add Employee" button and fill in the form
- **Edit Employee**: Click the edit icon (pencil) on any employee card
- **Delete Employee**: Click the delete icon (trash) on any employee card
- **View All**: Click "Clear" to reset search and view all employees

## 🤖 How AI Search Works

The system uses a two-step approach:

1. **Natural Language Processing**: Extracts filters from your query using pattern matching
   - Recognizes dates, departments, positions, salary ranges
   - Converts natural language to MongoDB queries

2. **Semantic Search**: Uses Sentence-BERT embeddings
   - Encodes your query and employee data into vector representations
   - Calculates cosine similarity for intelligent matching
   - Returns most relevant results ranked by similarity score

## 🔧 API Endpoints

### Employee Management
- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get single employee
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### AI Search
- `POST /api/search` - Natural language search
  ```json
  {
    "query": "employees who joined last year"
  }
  ```

### Utilities
- `GET /api/health` - Health check
- `POST /api/seed` - Seed sample data

## 🎨 UI Features

- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern Gradient Background**: Beautiful blue-to-purple gradient
- **Card-based Layout**: Clean, organized employee cards
- **Modal Forms**: Smooth add/edit experience
- **Loading States**: Visual feedback during operations
- **Error Handling**: Clear error messages
- **Icons**: Lucide React icons for visual clarity

## 🔒 Environment Variables

Backend `.env` file:
```
MONGO_URI=your_mongodb_connection_string
FLASK_ENV=development
FLASK_DEBUG=True
PORT=5000
```

## 📝 Sample Employee Schema

```json
{
  "name": "John Doe",
  "email": "john.doe@company.com",
  "position": "Senior Software Engineer",
  "department": "Engineering",
  "salary": 95000,
  "joinDate": "2022-03-15T00:00:00.000Z"
}
```

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `ModuleNotFoundError`
- **Solution**: Make sure virtual environment is activated and dependencies are installed

**Problem**: MongoDB connection error
- **Solution**: Check your MongoDB URI in `.env` file and ensure your IP is whitelisted in MongoDB Atlas

**Problem**: Model download fails
- **Solution**: Check internet connection. The Sentence-BERT model downloads on first run.

### Frontend Issues

**Problem**: `Cannot connect to backend`
- **Solution**: Ensure backend is running on port 5000

**Problem**: Tailwind styles not working
- **Solution**: Run `npm install` to ensure PostCSS and Tailwind are installed

## 🚀 Production Deployment

### Backend
- Use Gunicorn or uWSGI for production server
- Set `FLASK_DEBUG=False` in production
- Use environment variables for sensitive data

### Frontend
- Build for production: `npm run build`
- Deploy `dist` folder to hosting service (Netlify, Vercel, etc.)
- Update API base URL in `api.js` to production backend URL

## 📄 License

This project is open source and available for educational purposes.

## 🤝 Contributing

Feel free to fork, modify, and use this project for learning and development!

## 💡 Future Enhancements

- User authentication and authorization
- Advanced filters and sorting
- Export to CSV/PDF
- Employee photos and documents
- Performance reviews and notes
- Department analytics dashboard
- Email notifications
- Multi-language support

---

**Built with ❤️ using AI-powered technologies**
