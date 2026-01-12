import React, { useState, useEffect } from 'react';
import { 
  Table, Button, Badge, Form, InputGroup, Dropdown, 
  Modal, Image, Row, Col, Card, Tooltip, OverlayTrigger 
} from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faEdit, faTrash, faPrint, faToggleOn, faToggleOff,
  faSearch, faFilter, faDownload, faEye, faUserCircle,
  faCalendarAlt, faMapMarkerAlt, faVenusMars, faIdCard,
  faPrint as faPrintSingle, faFilePdf, faTimesCircle
} from '@fortawesome/free-solid-svg-icons';

const EmployeeTable = ({ 
  employees, 
  onEdit, 
  onDelete, 
  onToggleStatus,
  onSearch,
  onFilterChange,
  loading 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState(null);
  const [employeeToPrint, setEmployeeToPrint] = useState(null);

  useEffect(() => {
    if (onSearch) {
      onSearch(searchTerm, genderFilter, statusFilter);
    }
  }, [searchTerm, genderFilter, statusFilter]);

  const handleDeleteClick = (employee) => {
    setEmployeeToDelete(employee);
    setShowDeleteModal(true);
  };

  const handlePrintClick = (employee) => {
    setEmployeeToPrint(employee);
    setShowPrintModal(true);
  };

  const handleConfirmDelete = () => {
    if (employeeToDelete && onDelete) {
      onDelete(employeeToDelete.id);
    }
    setShowDeleteModal(false);
    setEmployeeToDelete(null);
  };

  const handlePrintAll = () => {
    window.print();
  };

  const handlePrintSingle = () => {
    if (employeeToPrint) {
      const printWindow = window.open('', '_blank');
      const printContent = generatePrintContent(employeeToPrint);
      
      printWindow.document.write(`
        <html>
          <head>
            <title>Employee Details - ${employeeToPrint.name}</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
              @media print {
                body { padding: 20px; }
                .no-print { display: none !important; }
                .print-header { 
                  border-bottom: 2px solid #007bff; 
                  margin-bottom: 30px;
                  padding-bottom: 15px;
                }
                .employee-card { 
                  border: 1px solid #dee2e6; 
                  border-radius: 10px;
                  padding: 20px;
                  margin-bottom: 20px;
                }
                .profile-img { 
                  width: 150px; 
                  height: 150px; 
                  border: 3px solid #007bff;
                  border-radius: 50%;
                }
                .detail-row { margin-bottom: 15px; }
                .detail-label { 
                  font-weight: 600; 
                  color: #495057;
                  width: 150px;
                  display: inline-block;
                }
                .badge { font-size: 0.9em; }
                .footer { 
                  margin-top: 30px; 
                  text-align: center; 
                  color: #6c757d;
                  font-size: 0.9em;
                }
              }
            </style>
          </head>
          <body>
            ${printContent}
            <div class="footer no-print">
              <button class="btn btn-primary" onclick="window.print()">Print</button>
              <button class="btn btn-secondary ms-2" onclick="window.close()">Close</button>
            </div>
          </body>
        </html>
      `);
      
      printWindow.document.close();
      printWindow.focus();
    }
    setShowPrintModal(false);
  };

  const generatePrintContent = (employee) => {
    const formattedDate = formatDate(employee.dob);
    const statusBadge = employee.isActive ? 
      '<span class="badge bg-success">Active</span>' : 
      '<span class="badge bg-secondary">Inactive</span>';

    return `
      <div class="container mt-4">
        <div class="print-header">
          <h1 class="text-primary">Employee Details</h1>
          <p class="text-muted">Generated on ${new Date().toLocaleDateString()}</p>
        </div>
        
        <div class="employee-card">
          <div class="row align-items-center">
            <div class="col-md-4 text-center">
              ${employee.image ? 
                `<img src="${employee.image}" class="profile-img img-fluid mb-3" alt="${employee.name}">` : 
                `<div class="profile-img d-flex align-items-center justify-content-center bg-primary text-white mb-3 mx-auto">
                   <span style="font-size: 3rem">${employee.name.charAt(0)}</span>
                 </div>`
              }
            </div>
            <div class="col-md-8">
              <h2 class="mb-4">${employee.name}</h2>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-id-card"></i> Employee ID:</span>
                <span class="text-dark">${employee.id}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-venus-mars"></i> Gender:</span>
                <span class="text-dark">${employee.gender}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-calendar-alt"></i> Date of Birth:</span>
                <span class="text-dark">${formattedDate}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-map-marker-alt"></i> State:</span>
                <span class="text-dark">${employee.state}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label"><i class="fas fa-toggle-on"></i> Status:</span>
                ${statusBadge}
              </div>
            </div>
          </div>
        </div>
        
        <div class="footer text-muted">
          <p>&copy; ${new Date().getFullYear()} Employee Management System</p>
        </div>
      </div>
    `;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    
    return age;
  };

  const getInitials = (name) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase();
  };

  return (
    <>
      <Card className="shadow-lg border-0 mb-4">
        <Card.Header className="bg-gradient-primary text-white py-3">
          <Row className="align-items-center">
            <Col xs={12} md={6}>
              <h4 className="mb-0">
                <FontAwesomeIcon icon={faIdCard} className="me-2" />
                Employee Directory
              </h4>
              <small className="opacity-75">Manage and search your employee database</small>
            </Col>
            <Col xs={12} md={6} className="mt-2 mt-md-0">
              <div className="d-flex flex-wrap gap-2 justify-content-md-end">
                <OverlayTrigger
                  placement="bottom"
                  overlay={<Tooltip>Search employees by name</Tooltip>}
                >
                  <InputGroup style={{ width: '200px' }}>
                    <InputGroup.Text className="bg-white">
                      <FontAwesomeIcon icon={faSearch} className="text-primary" />
                    </InputGroup.Text>
                    <Form.Control
                      placeholder="Search..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="border-start-0"
                    />
                    {searchTerm && (
                      <Button 
                        variant="link" 
                        className="text-secondary"
                        onClick={() => setSearchTerm('')}
                      >
                        <FontAwesomeIcon icon={faTimesCircle} />
                      </Button>
                    )}
                  </InputGroup>
                </OverlayTrigger>

                <Dropdown>
                  <OverlayTrigger
                    placement="bottom"
                    overlay={<Tooltip>Filter by gender</Tooltip>}
                  >
                    <Dropdown.Toggle 
                      variant="outline-light" 
                      className="d-flex align-items-center"
                    >
                      <FontAwesomeIcon icon={faVenusMars} className="me-2" />
                      {genderFilter === 'All' ? 'Gender' : genderFilter}
                    </Dropdown.Toggle>
                  </OverlayTrigger>
                  <Dropdown.Menu>
                    <Dropdown.Item 
                      onClick={() => setGenderFilter('All')}
                      active={genderFilter === 'All'}
                    >
                      All Genders
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item 
                      onClick={() => setGenderFilter('Male')}
                      active={genderFilter === 'Male'}
                    >
                      <FontAwesomeIcon icon="mars" className="me-2 text-primary" />
                      Male
                    </Dropdown.Item>
                    <Dropdown.Item 
                      onClick={() => setGenderFilter('Female')}
                      active={genderFilter === 'Female'}
                    >
                      <FontAwesomeIcon icon="venus" className="me-2 text-danger" />
                      Female
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>

                <Dropdown>
                  <OverlayTrigger
                    placement="bottom"
                    overlay={<Tooltip>Filter by status</Tooltip>}
                  >
                    <Dropdown.Toggle 
                      variant="outline-light" 
                      className="d-flex align-items-center"
                    >
                      <FontAwesomeIcon icon={faToggleOn} className="me-2" />
                      {statusFilter === 'All' ? 'Status' : statusFilter}
                    </Dropdown.Toggle>
                  </OverlayTrigger>
                  <Dropdown.Menu>
                    <Dropdown.Item 
                      onClick={() => setStatusFilter('All')}
                      active={statusFilter === 'All'}
                    >
                      All Status
                    </Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item 
                      onClick={() => setStatusFilter('Active')}
                      active={statusFilter === 'Active'}
                    >
                      <Badge bg="success" className="me-2">●</Badge>
                      Active
                    </Dropdown.Item>
                    <Dropdown.Item 
                      onClick={() => setStatusFilter('Inactive')}
                      active={statusFilter === 'Inactive'}
                    >
                      <Badge bg="secondary" className="me-2">●</Badge>
                      Inactive
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>

                <OverlayTrigger
                  placement="bottom"
                  overlay={<Tooltip>Print all employees</Tooltip>}
                >
                  <Button 
                    variant="light" 
                    className="d-flex align-items-center"
                    onClick={handlePrintAll}
                  >
                    <FontAwesomeIcon icon={faPrint} className="me-2" />
                    Print All
                  </Button>
                </OverlayTrigger>
              </div>
            </Col>
          </Row>
        </Card.Header>

        <Card.Body className="p-0">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" style={{ width: '3rem', height: '3rem' }} role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="mt-3 text-muted">Loading employees...</p>
            </div>
          ) : employees.length === 0 ? (
            <div className="text-center py-5">
              <FontAwesomeIcon 
                icon={faUserCircle} 
                className="text-muted mb-3" 
                style={{ fontSize: '4rem', opacity: 0.3 }} 
              />
              <h5 className="text-muted">No employees found</h5>
              <p className="text-muted">
                {searchTerm || genderFilter !== 'All' || statusFilter !== 'All' 
                  ? 'Try adjusting your search or filters' 
                  : 'Add your first employee to get started'}
              </p>
            </div>
          ) : (
            <div className="table-responsive">
              <Table hover className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th className="ps-4">
                      <FontAwesomeIcon icon={faIdCard} className="me-2" />
                      ID
                    </th>
                    <th>Profile</th>
                    <th>Employee</th>
                    <th>
                      <FontAwesomeIcon icon={faVenusMars} className="me-2" />
                      Gender
                    </th>
                    <th>
                      <FontAwesomeIcon icon={faCalendarAlt} className="me-2" />
                      Date of Birth
                    </th>
                    <th>
                      <FontAwesomeIcon icon={faMapMarkerAlt} className="me-2" />
                      State
                    </th>
                    <th>Status</th>
                    <th className="text-center pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(employee => (
                    <tr key={employee.id} className="align-middle">
                      <td className="ps-4 fw-bold text-primary">#{employee.id}</td>
                      <td>
                        <div className="position-relative">
                          {employee.image ? (
                            <Image
                              src={employee.image}
                              roundedCircle
                              width={50}
                              height={50}
                              alt={employee.name}
                              className="border border-3 border-primary-subtle shadow-sm"
                            />
                          ) : (
                            <div 
                              className="rounded-circle d-flex align-items-center justify-content-center shadow-sm"
                              style={{ 
                                width: 50, 
                                height: 50, 
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                fontSize: '1.2rem',
                                fontWeight: 'bold'
                              }}
                            >
                              {getInitials(employee.name)}
                            </div>
                          )}
                        </div>
                      </td>
                      <td>
                        <div>
                          <h6 className="mb-1 fw-semibold">{employee.name}</h6>
                          <small className="text-muted">Age: {calculateAge(employee.dob)} years</small>
                        </div>
                      </td>
                      <td>
                        <Badge 
                          bg={employee.gender === 'Male' ? 'primary' : 'danger'} 
                          className="px-3 py-2 rounded-pill"
                        >
                          <FontAwesomeIcon 
                            icon={employee.gender === 'Male' ? 'mars' : 'venus'} 
                            className="me-1" 
                          />
                          {employee.gender}
                        </Badge>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <FontAwesomeIcon icon={faCalendarAlt} className="text-muted me-2" />
                          <div>
                            <div>{formatDate(employee.dob)}</div>
                            <small className="text-muted">{calculateAge(employee.dob)} years old</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <FontAwesomeIcon icon={faMapMarkerAlt} className="text-muted me-2" />
                          <span>{employee.state}</span>
                        </div>
                      </td>
                      <td>
                        <OverlayTrigger
                          placement="top"
                          overlay={
                            <Tooltip>
                              Click to {employee.isActive ? 'deactivate' : 'activate'}
                            </Tooltip>
                          }
                        >
                          <Button
                            variant={employee.isActive ? 'success' : 'secondary'}
                            size="sm"
                            className="rounded-pill px-3 d-flex align-items-center"
                            onClick={() => onToggleStatus(employee.id)}
                          >
                            <FontAwesomeIcon 
                              icon={employee.isActive ? faToggleOn : faToggleOff} 
                              className="me-2" 
                            />
                            {employee.isActive ? 'Active' : 'Inactive'}
                          </Button>
                        </OverlayTrigger>
                      </td>
                      <td className="text-center pe-4">
                        <div className="d-flex justify-content-center gap-2">
                          <OverlayTrigger placement="top" overlay={<Tooltip>Edit Employee</Tooltip>}>
                            <Button
                              variant="outline-primary"
                              size="sm"
                              className="rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                              onClick={() => onEdit(employee)}
                            >
                              <FontAwesomeIcon icon={faEdit} />
                            </Button>
                          </OverlayTrigger>

                          <OverlayTrigger placement="top" overlay={<Tooltip>Print Details</Tooltip>}>
                            <Button
                              variant="outline-info"
                              size="sm"
                              className="rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                              onClick={() => handlePrintClick(employee)}
                            >
                              <FontAwesomeIcon icon={faPrintSingle} />
                            </Button>
                          </OverlayTrigger>

                          <OverlayTrigger placement="top" overlay={<Tooltip>Toggle Status</Tooltip>}>
                            <Button
                              variant={employee.isActive ? 'outline-warning' : 'outline-success'}
                              size="sm"
                              className="rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                              onClick={() => onToggleStatus(employee.id)}
                            >
                              <FontAwesomeIcon icon={employee.isActive ? faToggleOn : faToggleOff} />
                            </Button>
                          </OverlayTrigger>

                          <OverlayTrigger placement="top" overlay={<Tooltip>Delete Employee</Tooltip>}>
                            <Button
                              variant="outline-danger"
                              size="sm"
                              className="rounded-circle"
                              style={{ width: '36px', height: '36px' }}
                              onClick={() => handleDeleteClick(employee)}
                            >
                              <FontAwesomeIcon icon={faTrash} />
                            </Button>
                          </OverlayTrigger>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          )}
        </Card.Body>

        {employees.length > 0 && !loading && (
          <Card.Footer className="bg-light py-3">
            <Row className="align-items-center">
              <Col>
                <small className="text-muted">
                  Showing <strong>{employees.length}</strong> employee(s)
                  {searchTerm && ` matching "${searchTerm}"`}
                  {genderFilter !== 'All' && ` • Gender: ${genderFilter}`}
                  {statusFilter !== 'All' && ` • Status: ${statusFilter}`}
                </small>
              </Col>
              <Col className="text-end">
                <Button 
                  variant="outline-primary" 
                  size="sm"
                  onClick={handlePrintAll}
                  className="d-inline-flex align-items-center"
                >
                  <FontAwesomeIcon icon={faFilePdf} className="me-2" />
                  Export to PDF
                </Button>
              </Col>
            </Row>
          </Card.Footer>
        )}
      </Card>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="text-danger">
            <FontAwesomeIcon icon={faTrash} className="me-2" />
            Confirm Delete
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center py-4">
          <div className="mb-4">
            {employeeToDelete?.image ? (
              <Image
                src={employeeToDelete.image}
                roundedCircle
                width={80}
                height={80}
                alt={employeeToDelete.name}
                className="border mb-3"
              />
            ) : (
              <div 
                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                style={{ 
                  width: 80, 
                  height: 80, 
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                  fontSize: '2rem'
                }}
              >
                {employeeToDelete ? getInitials(employeeToDelete.name) : ''}
              </div>
            )}
            <h5>Delete {employeeToDelete?.name}?</h5>
            <p className="text-muted mb-0">
              Employee ID: <strong>#{employeeToDelete?.id}</strong>
            </p>
          </div>
          <p className="text-danger mb-4">
            <FontAwesomeIcon icon="exclamation-triangle" className="me-2" />
            This action cannot be undone. All employee data will be permanently removed.
          </p>
        </Modal.Body>
        <Modal.Footer className="border-0">
          <Button variant="light" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="danger" 
            onClick={handleConfirmDelete}
            className="d-flex align-items-center"
          >
            <FontAwesomeIcon icon={faTrash} className="me-2" />
            Delete Employee
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Print Modal */}
      <Modal show={showPrintModal} onHide={() => setShowPrintModal(false)} centered size="lg">
        <Modal.Header closeButton className="border-0 pb-0">
          <Modal.Title className="text-primary">
            <FontAwesomeIcon icon={faPrint} className="me-2" />
            Print Employee Details
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="py-4">
          {employeeToPrint && (
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <Row className="align-items-center">
                  <Col md={4} className="text-center">
                    {employeeToPrint.image ? (
                      <Image
                        src={employeeToPrint.image}
                        roundedCircle
                        width={120}
                        height={120}
                        alt={employeeToPrint.name}
                        className="border border-3 border-primary mb-3"
                      />
                    ) : (
                      <div 
                        className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                        style={{ 
                          width: 120, 
                          height: 120, 
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          fontSize: '2.5rem',
                          fontWeight: 'bold'
                        }}
                      >
                        {getInitials(employeeToPrint.name)}
                      </div>
                    )}
                  </Col>
                  <Col md={8}>
                    <h4 className="mb-3">{employeeToPrint.name}</h4>
                    <div className="row">
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">Employee ID</small>
                        <strong>#{employeeToPrint.id}</strong>
                      </div>
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">Gender</small>
                        <strong>{employeeToPrint.gender}</strong>
                      </div>
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">Date of Birth</small>
                        <strong>{formatDate(employeeToPrint.dob)}</strong>
                      </div>
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">Age</small>
                        <strong>{calculateAge(employeeToPrint.dob)} years</strong>
                      </div>
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">State</small>
                        <strong>{employeeToPrint.state}</strong>
                      </div>
                      <div className="col-6 mb-2">
                        <small className="text-muted d-block">Status</small>
                        <Badge bg={employeeToPrint.isActive ? 'success' : 'secondary'}>
                          {employeeToPrint.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          )}
          <div className="mt-4">
            <p className="text-muted mb-3">
              <FontAwesomeIcon icon="info-circle" className="me-2" />
              This will open the employee details in a new window optimized for printing.
            </p>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-0">
          <Button variant="light" onClick={() => setShowPrintModal(false)}>
            Cancel
          </Button>
          <Button 
            variant="primary" 
            onClick={handlePrintSingle}
            className="d-flex align-items-center"
          >
            <FontAwesomeIcon icon={faPrint} className="me-2" />
            Open Print Preview
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Print Styles */}
      <style jsx="true">{`
        @media print {
          .no-print, .card-header, .card-footer, .btn, .dropdown, .modal, 
          .tooltip, .overlay, .spinner-border, .text-muted small {
            display: none !important;
          }
          
          .table {
            border: 1px solid #dee2e6 !important;
          }
          
          .table th, .table td {
            border: 1px solid #dee2e6 !important;
            padding: 8px !important;
          }
          
          body {
            font-size: 12px !important;
            background: white !important;
            color: black !important;
          }
        }
        
        .card {
          border-radius: 15px !important;
          overflow: hidden !important;
        }
        
        .card-header {
          border-radius: 15px 15px 0 0 !important;
        }
        
        .table th {
          font-weight: 600 !important;
          text-transform: uppercase !important;
          font-size: 0.8rem !important;
          letter-spacing: 0.5px !important;
          color: #6c757d !important;
        }
        
        .table tbody tr {
          transition: all 0.3s ease !important;
        }
        
        .table tbody tr:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1) !important;
          z-index: 1 !important;
          position: relative !important;
        }
        
        .bg-gradient-primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
        }
        
        .rounded-circle {
          transition: transform 0.3s ease !important;
        }
        
        .rounded-circle:hover {
          transform: scale(1.1) !important;
        }
        
        .btn-circle {
          width: 36px !important;
          height: 36px !important;
          padding: 0 !important;
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
        }
      `}</style>
    </>
  );
};

export default EmployeeTable;