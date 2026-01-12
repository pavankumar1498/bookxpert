import { mockEmployees } from '../utils/constants';

// Get employees from localStorage or use mock data
const getEmployeesFromStorage = () => {
  const stored = localStorage.getItem('employees');
  return stored ? JSON.parse(stored) : [...mockEmployees];
};

// Save employees to localStorage
const saveEmployeesToStorage = (employees) => {
  localStorage.setItem('employees', JSON.stringify(employees));
};

export const employeeService = {
  getAllEmployees: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(getEmployeesFromStorage());
      }, 500);
    });
  },

  getEmployeeById: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        const employee = employees.find(emp => emp.id === id);
        if (employee) {
          resolve(employee);
        } else {
          reject(new Error('Employee not found'));
        }
      }, 500);
    });
  },

  addEmployee: (employee) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        const newEmployee = {
          ...employee,
          id: Date.now() // Generate unique ID
        };
        employees.push(newEmployee);
        saveEmployeesToStorage(employees);
        resolve(newEmployee);
      }, 500);
    });
  },

  updateEmployee: (id, updatedData) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        const index = employees.findIndex(emp => emp.id === id);
        
        if (index !== -1) {
          employees[index] = { ...employees[index], ...updatedData };
          saveEmployeesToStorage(employees);
          resolve(employees[index]);
        } else {
          reject(new Error('Employee not found'));
        }
      }, 500);
    });
  },

  deleteEmployee: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        const index = employees.findIndex(emp => emp.id === id);
        
        if (index !== -1) {
          employees.splice(index, 1);
          saveEmployeesToStorage(employees);
          resolve(true);
        } else {
          reject(new Error('Employee not found'));
        }
      }, 500);
    });
  },

  toggleEmployeeStatus: (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        const index = employees.findIndex(emp => emp.id === id);
        
        if (index !== -1) {
          employees[index].isActive = !employees[index].isActive;
          saveEmployeesToStorage(employees);
          resolve(employees[index]);
        } else {
          reject(new Error('Employee not found'));
        }
      }, 500);
    });
  },

  // Search and filter methods
  searchEmployees: (searchTerm, genderFilter, statusFilter) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const employees = getEmployeesFromStorage();
        
        let filtered = employees;
        
        // Search by name
        if (searchTerm) {
          filtered = filtered.filter(emp =>
            emp.name.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        
        // Filter by gender
        if (genderFilter && genderFilter !== 'All') {
          filtered = filtered.filter(emp => emp.gender === genderFilter);
        }
        
        // Filter by status
        if (statusFilter && statusFilter !== 'All') {
          const isActive = statusFilter === 'Active';
          filtered = filtered.filter(emp => emp.isActive === isActive);
        }
        
        resolve(filtered);
      }, 300);
    });
  }
};