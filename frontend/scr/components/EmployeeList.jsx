import { useState, useEffect } from 'react';
import { employeeAPI } from '../services/api';
import { 
  Search, 
  Plus, 
  Edit2, 
  Trash2, 
  Mail, 
  Briefcase, 
  Building2, 
  DollarSign,
  Calendar,
  Sparkles,
  Database,
  X,
  Save
} from 'lucide-react';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    department: '',
    salary: '',
    joinDate: ''
  });

  // Load all employees on mount
  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await employeeAPI.getAll();
      setEmployees(data);
      setSearchResults(null);
    } catch (err) {
      setError('Failed to load employees. Make sure the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSmartSearch = async () => {
    if (!searchQuery.trim()) {
      loadEmployees();
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const data = await employeeAPI.smartSearch(searchQuery);
      setSearchResults(data);
    } catch (err) {
      setError('Search failed. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await employeeAPI.create({
        ...formData,
        salary: parseInt(formData.salary),
        joinDate: new Date(formData.joinDate).toISOString()
      });
      setShowAddModal(false);
      resetForm();
      loadEmployees();
    } catch (err) {
      setError('Failed to add employee.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateEmployee = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await employeeAPI.update(editingEmployee._id, {
        ...formData,
        salary: parseInt(formData.salary),
        joinDate: new Date(formData.joinDate).toISOString()
      });
      setEditingEmployee(null);
      resetForm();
      loadEmployees();
    } catch (err) {
      setError('Failed to update employee.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    try {
      setLoading(true);
      await employeeAPI.delete(id);
      loadEmployees();
    } catch (err) {
      setError('Failed to delete employee.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSeedDatabase = async () => {
    try {
      setLoading(true);
      await employeeAPI.seedDatabase();
      loadEmployees();
    } catch (err) {
      setError('Failed to seed database.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (employee) => {
    setEditingEmployee(employee);
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department,
      salary: employee.salary.toString(),
      joinDate: employee.joinDate.split('T')[0]
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      position: '',
      department: '',
      salary: '',
      joinDate: ''
    });
  };

  const displayEmployees = searchResults ? searchResults.results : employees;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center justify-center gap-3">
            <Sparkles className="text-primary-600" size={36} />
            AI-Powered Employee Database
          </h1>
          <p className="text-gray-600">Natural language search powered by Sentence-BERT</p>
        </div>

        {/* Search Bar */}
        <div className="card mb-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder='Try: "employees who joined last year" or "senior developers in engineering"'
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSmartSearch()}
                  className="input-field pl-10"
                />
              </div>
            </div>
            <button onClick={handleSmartSearch} className="btn-primary flex items-center gap-2">
              <Sparkles size={18} />
              AI Search
            </button>
            <button onClick={loadEmployees} className="btn-secondary">
              Clear
            </button>
          </div>

          {searchResults && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Query:</strong> {searchResults.query} | 
                <strong> Results:</strong> {searchResults.count} employees found
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-6">
          <button 
            onClick={() => setShowAddModal(true)} 
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} />
            Add Employee
          </button>
          <button 
            onClick={handleSeedDatabase} 
            className="btn-secondary flex items-center gap-2"
          >
            <Database size={18} />
            Seed Sample Data
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        )}

        {/* Employee Grid */}
        {!loading && displayEmployees.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayEmployees.map((employee) => (
              <div key={employee._id} className="card hover:shadow-xl transition-shadow duration-300">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{employee.name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditModal(employee)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteEmployee(employee._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Mail size={16} className="text-primary-600" />
                    <span className="text-sm">{employee.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Briefcase size={16} className="text-primary-600" />
                    <span className="text-sm">{employee.position}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Building2 size={16} className="text-primary-600" />
                    <span className="text-sm">{employee.department}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <DollarSign size={16} className="text-primary-600" />
                    <span className="text-sm font-semibold">${employee.salary.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar size={16} className="text-primary-600" />
                    <span className="text-sm">
                      Joined: {new Date(employee.joinDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && displayEmployees.length === 0 && (
          <div className="text-center py-12 card">
            <Database size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Employees Found</h3>
            <p className="text-gray-500 mb-4">Get started by adding employees or seeding sample data.</p>
            <button onClick={handleSeedDatabase} className="btn-primary">
              Seed Sample Data
            </button>
          </div>
        )}

        {/* Add/Edit Modal */}
        {(showAddModal || editingEmployee) && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingEmployee(null);
                      resetForm();
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Position *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.position}
                        onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Department *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Salary *
                      </label>
                      <input
                        type="number"
                        required
                        value={formData.salary}
                        onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Join Date *
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.joinDate}
                        onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                        className="input-field"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                      <Save size={18} />
                      {editingEmployee ? 'Update' : 'Add'} Employee
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowAddModal(false);
                        setEditingEmployee(null);
                        resetForm();
                      }}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeList;