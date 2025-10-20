from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
import os
from dotenv import load_dotenv
from sentence_transformers import SentenceTransformer
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import dateparser
import re

# Load environment variables
load_dotenv()

app = Flask(__name__)
CORS(app)

# MongoDB Connection
MONGO_URI = os.getenv('MONGO_URI')
client = MongoClient(MONGO_URI)
db = client['employee_db']
employees_collection = db['employees']

# Load Sentence-BERT model for semantic search
print("Loading Sentence-BERT model...")
model = SentenceTransformer('all-MiniLM-L6-v2')
print("Model loaded successfully!")

# Helper function to serialize MongoDB documents
def serialize_employee(employee):
    if employee:
        employee['_id'] = str(employee['_id'])
        if 'joinDate' in employee and isinstance(employee['joinDate'], datetime):
            employee['joinDate'] = employee['joinDate'].isoformat()
    return employee

# Natural Language Query Processing
def process_nl_query(query):
    """
    Process natural language queries and convert them to MongoDB filters
    """
    query_lower = query.lower()
    filters = {}
    
    # Date-based queries
    date_patterns = [
        (r'joined (last year|previous year)', lambda: get_last_year_filter()),
        (r'joined (this year|current year)', lambda: get_this_year_filter()),
        (r'joined in (\d{4})', lambda m: {'joinDate': {'$gte': datetime(int(m.group(1)), 1, 1), '$lt': datetime(int(m.group(1)) + 1, 1, 1)}}),
        (r'joined (before|after) ([\w\s,]+)', lambda m: get_date_comparison_filter(m.group(1), m.group(2))),
    ]
    
    for pattern, filter_func in date_patterns:
        match = re.search(pattern, query_lower)
        if match:
            if callable(filter_func):
                result = filter_func(match) if 'group' in dir(match) and pattern.count('(') > 1 else filter_func()
                if result:
                    filters.update(result)
    
    # Department queries
    if 'engineering' in query_lower or 'engineer' in query_lower:
        filters['department'] = {'$regex': 'engineering', '$options': 'i'}
    elif 'sales' in query_lower:
        filters['department'] = {'$regex': 'sales', '$options': 'i'}
    elif 'marketing' in query_lower:
        filters['department'] = {'$regex': 'marketing', '$options': 'i'}
    elif 'hr' in query_lower or 'human resource' in query_lower:
        filters['department'] = {'$regex': 'hr', '$options': 'i'}
    elif 'finance' in query_lower:
        filters['department'] = {'$regex': 'finance', '$options': 'i'}
    
    # Position queries
    if 'manager' in query_lower:
        filters['position'] = {'$regex': 'manager', '$options': 'i'}
    elif 'developer' in query_lower:
        filters['position'] = {'$regex': 'developer', '$options': 'i'}
    elif 'senior' in query_lower:
        filters['position'] = {'$regex': 'senior', '$options': 'i'}
    elif 'junior' in query_lower:
        filters['position'] = {'$regex': 'junior', '$options': 'i'}
    
    # Salary queries
    salary_match = re.search(r'salary (greater than|more than|above|over) ([\d,]+)', query_lower)
    if salary_match:
        amount = int(salary_match.group(2).replace(',', ''))
        filters['salary'] = {'$gt': amount}
    
    salary_match = re.search(r'salary (less than|below|under) ([\d,]+)', query_lower)
    if salary_match:
        amount = int(salary_match.group(2).replace(',', ''))
        filters['salary'] = {'$lt': amount}
    
    return filters

def get_last_year_filter():
    current_year = datetime.now().year
    last_year = current_year - 1
    return {
        'joinDate': {
            '$gte': datetime(last_year, 1, 1),
            '$lt': datetime(current_year, 1, 1)
        }
    }

def get_this_year_filter():
    current_year = datetime.now().year
    return {
        'joinDate': {
            '$gte': datetime(current_year, 1, 1),
            '$lt': datetime(current_year + 1, 1, 1)
        }
    }

def get_date_comparison_filter(comparison, date_string):
    parsed_date = dateparser.parse(date_string)
    if parsed_date:
        if comparison == 'before':
            return {'joinDate': {'$lt': parsed_date}}
        elif comparison == 'after':
            return {'joinDate': {'$gt': parsed_date}}
    return {}

# Semantic search using Sentence-BERT
def semantic_search(query, employees, top_k=10):
    """
    Perform semantic search on employee data using Sentence-BERT
    """
    if not employees:
        return []
    
    # Create text representations of employees
    employee_texts = []
    for emp in employees:
        text = f"{emp.get('name', '')} {emp.get('position', '')} {emp.get('department', '')} {emp.get('email', '')}"
        employee_texts.append(text)
    
    # Encode query and employee texts
    query_embedding = model.encode([query])
    employee_embeddings = model.encode(employee_texts)
    
    # Calculate cosine similarity
    similarities = cosine_similarity(query_embedding, employee_embeddings)[0]
    
    # Get top-k results
    top_indices = np.argsort(similarities)[::-1][:top_k]
    
    # Return employees with similarity scores
    results = []
    for idx in top_indices:
        if similarities[idx] > 0.3:  # Threshold for relevance
            results.append(employees[idx])
    
    return results

# Routes
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'AI-powered Employee DB is running'})

@app.route('/api/employees', methods=['GET'])
def get_employees():
    try:
        employees = list(employees_collection.find())
        return jsonify([serialize_employee(emp) for emp in employees])
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/employees/<employee_id>', methods=['GET'])
def get_employee(employee_id):
    try:
        employee = employees_collection.find_one({'_id': ObjectId(employee_id)})
        if employee:
            return jsonify(serialize_employee(employee))
        return jsonify({'error': 'Employee not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/employees', methods=['POST'])
def create_employee():
    try:
        data = request.json
        
        # Convert joinDate string to datetime
        if 'joinDate' in data:
            data['joinDate'] = datetime.fromisoformat(data['joinDate'].replace('Z', '+00:00'))
        
        result = employees_collection.insert_one(data)
        new_employee = employees_collection.find_one({'_id': result.inserted_id})
        return jsonify(serialize_employee(new_employee)), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/employees/<employee_id>', methods=['PUT'])
def update_employee(employee_id):
    try:
        data = request.json
        
        # Convert joinDate string to datetime if present
        if 'joinDate' in data:
            data['joinDate'] = datetime.fromisoformat(data['joinDate'].replace('Z', '+00:00'))
        
        result = employees_collection.update_one(
            {'_id': ObjectId(employee_id)},
            {'$set': data}
        )
        
        if result.modified_count > 0 or result.matched_count > 0:
            updated_employee = employees_collection.find_one({'_id': ObjectId(employee_id)})
            return jsonify(serialize_employee(updated_employee))
        return jsonify({'error': 'Employee not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/employees/<employee_id>', methods=['DELETE'])
def delete_employee(employee_id):
    try:
        result = employees_collection.delete_one({'_id': ObjectId(employee_id)})
        if result.deleted_count > 0:
            return jsonify({'message': 'Employee deleted successfully'})
        return jsonify({'error': 'Employee not found'}), 404
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/search', methods=['POST'])
def smart_search():
    """
    AI-powered natural language search endpoint
    """
    try:
        data = request.json
        query = data.get('query', '')
        
        if not query:
            return jsonify({'error': 'Query is required'}), 400
        
        # Step 1: Process natural language to extract filters
        filters = process_nl_query(query)
        
        # Step 2: Query database with filters
        if filters:
            employees = list(employees_collection.find(filters))
        else:
            employees = list(employees_collection.find())
        
        # Step 3: Apply semantic search for better ranking
        if employees:
            employees = semantic_search(query, employees)
        
        return jsonify({
            'query': query,
            'filters_applied': filters,
            'results': [serialize_employee(emp) for emp in employees],
            'count': len(employees)
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/seed', methods=['POST'])
def seed_database():
    """
    Seed the database with sample employee data
    """
    try:
        # Clear existing data
        employees_collection.delete_many({})
        
        # Sample employees
        sample_employees = [
            {
                'name': 'John Doe',
                'email': 'john.doe@company.com',
                'position': 'Senior Software Engineer',
                'department': 'Engineering',
                'salary': 95000,
                'joinDate': datetime(2022, 3, 15)
            },
            {
                'name': 'Jane Smith',
                'email': 'jane.smith@company.com',
                'position': 'Product Manager',
                'department': 'Product',
                'salary': 105000,
                'joinDate': datetime(2023, 1, 10)
            },
            {
                'name': 'Mike Johnson',
                'email': 'mike.johnson@company.com',
                'position': 'Marketing Manager',
                'department': 'Marketing',
                'salary': 85000,
                'joinDate': datetime(2023, 6, 20)
            },
            {
                'name': 'Sarah Williams',
                'email': 'sarah.williams@company.com',
                'position': 'Junior Developer',
                'department': 'Engineering',
                'salary': 65000,
                'joinDate': datetime(2024, 2, 1)
            },
            {
                'name': 'David Brown',
                'email': 'david.brown@company.com',
                'position': 'Sales Manager',
                'department': 'Sales',
                'salary': 90000,
                'joinDate': datetime(2021, 9, 5)
            },
            {
                'name': 'Emily Davis',
                'email': 'emily.davis@company.com',
                'position': 'HR Manager',
                'department': 'Human Resources',
                'salary': 80000,
                'joinDate': datetime(2022, 11, 12)
            },
            {
                'name': 'Robert Miller',
                'email': 'robert.miller@company.com',
                'position': 'Senior Developer',
                'department': 'Engineering',
                'salary': 98000,
                'joinDate': datetime(2023, 4, 18)
            },
            {
                'name': 'Lisa Anderson',
                'email': 'lisa.anderson@company.com',
                'position': 'Finance Manager',
                'department': 'Finance',
                'salary': 92000,
                'joinDate': datetime(2023, 8, 25)
            }
        ]
        
        employees_collection.insert_many(sample_employees)
        
        return jsonify({
            'message': 'Database seeded successfully',
            'count': len(sample_employees)
        }), 201
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    app.run(debug=True, host='0.0.0.0', port=port)