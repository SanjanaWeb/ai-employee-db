# 🏗️ System Architecture

## Overview

This is a modern full-stack web application with AI-powered search capabilities.

```
┌─────────────────────────────────────────────────────────────┐
│                         USER BROWSER                         │
│                     http://localhost:3000                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP Requests
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │   App.jsx   │──│ EmployeeList │──│  API Service │       │
│  │   (Root)    │  │  (Component) │  │   (Axios)    │       │
│  └─────────────┘  └──────────────┘  └──────────────┘       │
│         │                                    │               │
│         │         Tailwind CSS               │               │
│         └────────────────────────────────────┘               │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ REST API Calls
                              │ (JSON over HTTP)
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   BACKEND (Flask + Python)                   │
│                     http://localhost:5000                    │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    Flask Routes                       │   │
│  │  /api/employees  /api/search  /api/seed             │   │
│  └──────────────────────────────────────────────────────┘   │
│                              │                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              AI Processing Layer                      │   │
│  │  ┌────────────────┐    ┌──────────────────┐         │   │
│  │  │ NLP Query      │    │ Sentence-BERT    │         │   │
│  │  │ Processing     │───▶│ Semantic Search  │         │   │
│  │  │ (Regex/Parse)  │    │ (Embeddings)     │         │   │
│  │  └────────────────┘    └──────────────────┘         │   │
│  └──────────────────────────────────────────────────────┘   │
│                              │                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Database Layer (PyMongo)                 │   │
│  │              CRUD Operations + Queries                │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ MongoDB Protocol
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    MongoDB Atlas (Cloud)                     │
│                    Database: employee_db                     │
│                  Collection: employees                       │
└─────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend Layer

#### React Application
- **Framework**: React 18 with functional components and hooks
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS for utility-first styling
- **State Management**: React useState and useEffect hooks

#### Key Components
1. **App.jsx**: Root component
2. **EmployeeList.jsx**: Main component handling all UI logic
   - Employee display grid
   - Search interface
   - Add/Edit modals
   - CRUD operations

#### API Service Layer
- **api.js**: Centralized Axios instance
- Handles all HTTP communication
- Base URL configuration
- Error handling

### Backend Layer

#### Flask Application
- **Framework**: Flask (Python web framework)
- **CORS**: Flask-CORS for cross-origin requests
- **Port**: 5000 (configurable via .env)

#### API Endpoints

```
GET    /api/health              → Health check
GET    /api/employees           → Get all employees
GET    /api/employees/:id       → Get single employee
POST   /api/employees           → Create employee
PUT    /api/employees/:id       → Update employee
DELETE /api/employees/:id       → Delete employee
POST   /api/search              → AI-powered search
POST   /api/seed                → Seed sample data
```

#### AI Processing Pipeline

```
User Query: "employees who joined last year"
                    ↓
┌─────────────────────────────────────────┐
│  Step 1: NLP Query Processing           │
│  - Extract date patterns                │
│  - Identify department keywords         │
│  - Parse salary ranges                  │
│  - Generate MongoDB filters             │
└─────────────────────────────────────────┘
                    ↓
         MongoDB Query Filters
         { joinDate: { $gte: ..., $lt: ... } }
                    ↓
┌─────────────────────────────────────────┐
│  Step 2: Database Query                 │
│  - Execute filtered query               │
│  - Retrieve matching employees          │
└─────────────────────────────────────────┘
                    ↓
         List of Matching Employees
                    ↓
┌─────────────────────────────────────────┐
│  Step 3: Semantic Search                │
│  - Encode query with Sentence-BERT      │
│  - Encode employee data                 │
│  - Calculate cosine similarity          │
│  - Rank by relevance score              │
│  - Filter by threshold (>0.3)           │
└─────────────────────────────────────────┘
                    ↓
         Ranked Results
```

### Database Layer

#### MongoDB Atlas
- **Type**: Cloud-hosted NoSQL database
- **Database**: employee_db
- **Collection**: employees

#### Employee Schema
```javascript
{
  _id: ObjectId,           // Auto-generated
  name: String,            // Required
  email: String,           // Required
  position: String,        // Required
  department: String,      // Required
  salary: Number,          // Required
  joinDate: ISODate        // Required
}
```

## Data Flow

### 1. Create Employee Flow
```
User fills form → Submit
       ↓
Frontend validates data
       ↓
POST /api/employees with JSON
       ↓
Backend validates and converts dates
       ↓
MongoDB inserts document
       ↓
Backend returns created employee
       ↓
Frontend updates UI with new employee
```

### 2. AI Search Flow
```
User enters query → "senior developers"
       ↓
Frontend sends query to backend
       ↓
Backend NLP processing
  - Detects "senior" → position filter
  - Detects "developer" → position filter
       ↓
MongoDB query with filters
       ↓
Sentence-BERT semantic ranking
  - Encode query: [0.23, -0.45, 0.67, ...]
  - Encode employees: [[0.21, -0.43, ...], ...]
  - Calculate similarity scores
  - Sort by relevance
       ↓
Return ranked results
       ↓
Frontend displays results with query info
```

### 3. Update Employee Flow
```
User clicks edit → Modal opens with data
       ↓
User modifies fields → Submit
       ↓
Frontend validates changes
       ↓
PUT /api/employees/:id with JSON
       ↓
Backend updates document
       ↓
MongoDB $set operation
       ↓
Backend returns updated employee
       ↓
Frontend refreshes employee list
```

## Technology Stack Details

### Frontend Technologies
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| Vite | 5.0.8 | Build tool |
| Tailwind CSS | 3.3.6 | Styling |
| Axios | 1.6.2 | HTTP client |
| Lucide React | 0.294.0 | Icons |

### Backend Technologies
| Technology | Version | Purpose |
|------------|---------|---------|
| Flask | 3.0.0 | Web framework |
| PyMongo | 4.6.1 | MongoDB driver |
| Sentence-Transformers | 2.2.2 | AI embeddings |
| PyTorch | 2.1.2 | ML framework |
| Flask-CORS | 4.0.0 | CORS handling |

### AI Model
- **Model**: all-MiniLM-L6-v2
- **Type**: Sentence-BERT transformer
- **Size**: ~80MB
- **Embedding Dimension**: 384
- **Purpose**: Generate semantic embeddings for text

## Security Considerations

### Current Implementation
- CORS enabled for local development
- Environment variables for sensitive data
- MongoDB connection string in .env file

### Production Recommendations
1. **Authentication**: Add JWT or session-based auth
2. **Authorization**: Role-based access control
3. **Input Validation**: Sanitize all user inputs
4. **HTTPS**: Use SSL/TLS in production
5. **Rate Limiting**: Prevent API abuse
6. **MongoDB**: Use connection pooling and indexes
7. **Environment**: Separate dev/prod configurations

## Performance Characteristics

### Backend
- **Model Loading**: ~2-3 seconds on first startup
- **Search Query**: ~100-500ms depending on dataset size
- **CRUD Operations**: ~50-100ms
- **Semantic Encoding**: ~10-50ms per employee

### Frontend
- **Initial Load**: ~1-2 seconds
- **Search Response**: ~200-600ms (including network)
- **UI Updates**: Instant (React virtual DOM)

## Scalability Considerations

### Current Limitations
- Single-threaded Flask (development server)
- In-memory model loading
- No caching layer
- No load balancing

### Scaling Strategies
1. **Backend**: Use Gunicorn/uWSGI with multiple workers
2. **Database**: MongoDB sharding and replication
3. **Caching**: Redis for frequent queries
4. **CDN**: Static asset delivery
5. **Load Balancer**: Distribute traffic across servers
6. **Model Serving**: Separate AI service with GPU support

## Development Workflow

```
Developer makes changes
       ↓
Frontend: Vite hot reload (instant)
Backend: Manual restart required
       ↓
Test locally
       ↓
Commit to version control
       ↓
Deploy to production
```

## Deployment Architecture (Production)

```
┌─────────────┐
│   Netlify   │ ← Frontend (Static Files)
│   or Vercel │
└─────────────┘
       │
       │ API Calls
       ▼
┌─────────────┐
│   Heroku    │ ← Backend (Flask + Gunicorn)
│   or AWS    │
└─────────────┘
       │
       │ Database Connection
       ▼
┌─────────────┐
│   MongoDB   │ ← Database (Atlas)
│   Atlas     │
└─────────────┘
```

---

**This architecture provides a solid foundation for an AI-powered employee management system with room for growth and enhancement.**
