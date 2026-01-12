import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Badge, ProgressBar } from 'react-bootstrap';
import { toast, Toaster } from 'react-hot-toast';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faUserPlus, faUsers, faUserCheck, faUserSlash, 
  faChartLine, faDatabase, faPlusCircle, 
  faRefresh, faArrowTrendUp, faArrowTrendDown,
  faIdCard, faCrown,
  faVenusMars
} from '@fortawesome/free-solid-svg-icons';
import EmployeeTable from './EmployeeTable';
import EmployeeForm from './EmployeeForm';
import { employeeService } from '../../services/employeeService';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    inactive: 0,
    male: 0,
    female: 0,
    other: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [activeRate, setActiveRate] = useState(0);

  useEffect(() => {
    fetchEmployees();
    // Simulate recent activity
    setRecentActivity([
      { id: 1, action: 'New employee added', name: 'John Doe', time: '2 hours ago', type: 'add' },
      { id: 2, action: 'Profile updated', name: 'Sarah Smith', time: '5 hours ago', type: 'update' },
      { id: 3, action: 'Status changed', name: 'Mike Johnson', time: '1 day ago', type: 'status' },
      { id: 4, action: 'Employee removed', name: 'Emma Wilson', time: '2 days ago', type: 'delete' },
    ]);
  }, []);

  useEffect(() => {
    updateStats();
  }, [employees]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const data = await employeeService.getAllEmployees();
      setEmployees(data);
      setFilteredEmployees(data);
      
      // Update activity rate
      if (data.length > 0) {
        const activeCount = data.filter(emp => emp.isActive).length;
        const rate = Math.round((activeCount / data.length) * 100);
        setActiveRate(rate);
      }
    } catch (error) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const updateStats = () => {
    const total = employees.length;
    const active = employees.filter(emp => emp.isActive).length;
    const inactive = total - active;
    const male = employees.filter(emp => emp.gender === 'Male').length;
    const female = employees.filter(emp => emp.gender === 'Female').length;
    const other = employees.filter(emp => emp.gender === 'Other').length;
    
    setStats({ total, active, inactive, male, female, other });
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setShowForm(true);
  };

  const handleEditEmployee = (employee) => {
    setSelectedEmployee(employee);
    setShowForm(true);
  };

  const handleFormSubmit = async (employeeData) => {
    try {
      if (selectedEmployee) {
        await employeeService.updateEmployee(selectedEmployee.id, employeeData);
        toast.success('Employee updated successfully! 🎉');
      } else {
        await employeeService.addEmployee(employeeData);
        toast.success('Employee added successfully! ✅');
      }
      fetchEmployees();
    } catch (error) {
      toast.error('Failed to save employee');
    }
  };

  const handleDeleteEmployee = async (id) => {
    try {
      await employeeService.deleteEmployee(id);
      toast.success('Employee deleted successfully');
      fetchEmployees();
    } catch (error) {
      toast.error('Failed to delete employee');
    }
  };

  const handleToggleStatus = async (id) => {
    try {
      await employeeService.toggleEmployeeStatus(id);
      toast.success('Status updated successfully');
      fetchEmployees();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleSearch = async (searchTerm, genderFilter, statusFilter) => {
    try {
      const results = await employeeService.searchEmployees(
        searchTerm,
        genderFilter,
        statusFilter
      );
      setFilteredEmployees(results);
    } catch (error) {
      toast.error('Failed to search employees');
    }
  };

  const handleRefresh = () => {
    fetchEmployees();
    toast.success('Data refreshed! 🔄');
  };

  const getActivityIcon = (type) => {
    switch(type) {
      case 'add': return 'user-plus';
      case 'update': return 'edit';
      case 'status': return 'toggle-on';
      case 'delete': return 'trash';
      default: return 'bell';
    }
  };

  const getActivityColor = (type) => {
    switch(type) {
      case 'add': return 'success';
      case 'update': return 'primary';
      case 'status': return 'warning';
      case 'delete': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <Container fluid className="py-4 dashboard-container">
      <Toaster 
        position="top-right" 
        toastOptions={{
          duration: 3000,
          style: {
            background: '#363636',
            color: '#fff',
            borderRadius: '10px',
          },
        }}
      />
      
      {/* Dashboard Header */}
      <Row className="mb-4 align-items-center">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="fw-bold mb-1 gradient-text">Employee Dashboard</h1>
              <p className="text-muted mb-0">
                <FontAwesomeIcon icon={faDatabase} className="me-2" />
                Welcome to your employee management system
              </p>
            </div>
            <div className="d-flex gap-2">
              <Button 
                variant="outline-primary" 
                onClick={handleRefresh}
                className="d-flex align-items-center"
              >
                <FontAwesomeIcon icon={faRefresh} className="me-2" />
                Refresh
              </Button>
              <Button 
                variant="primary" 
                onClick={handleAddEmployee}
                className="d-flex align-items-center shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none'
                }}
              >
                <FontAwesomeIcon icon={faUserPlus} className="me-2" />
                Add New Employee
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Stats Cards Row */}
      <Row className="mb-4 g-3">
        <Col xl={3} lg={6}>
          <Card className="border-0 shadow-lg h-100 stats-card" style={{ borderLeft: '4px solid #667eea' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center">
                <div className="icon-wrapper bg-primary-subtle rounded-circle p-3 me-3">
                  <FontAwesomeIcon icon={faUsers} className="text-primary" size="lg" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Total Employees</h6>
                  <h2 className="fw-bold mb-0">{stats.total}</h2>
                  <small className="text-success">
                    <FontAwesomeIcon icon={faArrowTrendUp} className="me-1" />
                    +12% from last month
                  </small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6}>
          <Card className="border-0 shadow-lg h-100 stats-card" style={{ borderLeft: '4px solid #10b981' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center">
                <div className="icon-wrapper bg-success-subtle rounded-circle p-3 me-3">
                  <FontAwesomeIcon icon={faUserCheck} className="text-success" size="lg" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Active Employees</h6>
                  <h2 className="fw-bold mb-0">{stats.active}</h2>
                  <ProgressBar now={stats.total > 0 ? (stats.active / stats.total) * 100 : 0} 
                    variant="success" className="mt-2" style={{ height: '6px' }} />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6}>
          <Card className="border-0 shadow-lg h-100 stats-card" style={{ borderLeft: '4px solid #6b7280' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center">
                <div className="icon-wrapper bg-secondary-subtle rounded-circle p-3 me-3">
                  <FontAwesomeIcon icon={faUserSlash} className="text-secondary" size="lg" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Inactive Employees</h6>
                  <h2 className="fw-bold mb-0">{stats.inactive}</h2>
                  <small className="text-muted">{stats.total > 0 ? Math.round((stats.inactive / stats.total) * 100) : 0}% of total</small>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xl={3} lg={6}>
          <Card className="border-0 shadow-lg h-100 stats-card" style={{ borderLeft: '4px solid #f59e0b' }}>
            <Card.Body className="p-4">
              <div className="d-flex align-items-center">
                <div className="icon-wrapper bg-warning-subtle rounded-circle p-3 me-3">
                  <FontAwesomeIcon icon={faChartLine} className="text-warning" size="lg" />
                </div>
                <div>
                  <h6 className="text-muted mb-1">Activity Rate</h6>
                  <h2 className="fw-bold mb-0">{activeRate}%</h2>
                  <div className="d-flex align-items-center">
                    <ProgressBar now={activeRate} 
                      className="flex-grow-1 me-2" 
                      style={{ height: '6px' }} />
                    <small className={activeRate > 70 ? 'text-success' : 'text-warning'}>
                      {activeRate > 70 ? 'High' : 'Moderate'}
                    </small>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Gender Distribution and Recent Activity */}
      <Row className="mb-4 g-3">
        <Col lg={12}>
          {/* Employee Table */}
          <Card className="border-0 shadow-lg h-100">
            <Card.Header className="bg-white border-0 py-3">
              <h5 className="mb-0">
                <FontAwesomeIcon icon={faIdCard} className="me-2 text-primary" />
                Employee Directory
              </h5>
            </Card.Header>
            <Card.Body className="p-0">
              <EmployeeTable
                employees={filteredEmployees}
                onEdit={handleEditEmployee}
                onDelete={handleDeleteEmployee}
                onToggleStatus={handleToggleStatus}
                onSearch={handleSearch}
                loading={loading}
              />
            </Card.Body>
          </Card>
        </Col>

    
      </Row>

      {/* Quick Stats Footer */}
    

      {/* Employee Form Modal */}
      <EmployeeForm
        show={showForm}
        handleClose={() => setShowForm(false)}
        employee={selectedEmployee}
        onSubmit={handleFormSubmit}
      />

      {/* Custom CSS */}
      <style jsx="true">{`
        .dashboard-container {
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          min-height: 100vh;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .stats-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          border-radius: 15px !important;
          overflow: hidden;
        }
        
        .stats-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1) !important;
        }
        
        .icon-wrapper {
          transition: transform 0.3s ease;
        }
        
        .stats-card:hover .icon-wrapper {
          transform: scale(1.1);
        }
        
        .activity-feed {
          max-height: 300px;
          overflow-y: auto;
        }
        
        .activity-feed::-webkit-scrollbar {
          width: 5px;
        }
        
        .activity-feed::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }
        
        .activity-feed::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }
        
        .activity-feed::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
        
        .activity-item {
          transition: background-color 0.2s ease;
          border-radius: 8px;
          padding: 0 10px;
        }
        
        .activity-item:hover {
          background-color: #f8f9fa;
        }
        
        .color-indicator {
          transition: transform 0.3s ease;
        }
        
        .color-indicator:hover {
          transform: scale(1.2);
        }
        
        .btn-shadow {
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }
        
        .btn-shadow:hover {
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
        }
        
        .bg-pink {
          background-color: #ec4899 !important;
        }
      `}</style>
    </Container>
  );
};

export default Dashboard;