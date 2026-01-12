import React, { useState, useEffect } from 'react';
import { Form, Button, Modal, Row, Col, Image, Alert } from 'react-bootstrap';
import { states } from '../../utils/constants';

const EmployeeForm = ({ show, handleClose, employee, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    gender: 'Male',
    dob: '',
    state: '',
    isActive: true,
    image: null,
    imagePreview: null
  });

  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name || '',
        gender: employee.gender || 'Male',
        dob: employee.dob || '',
        state: employee.state || '',
        isActive: employee.isActive !== undefined ? employee.isActive : true,
        image: employee.image || null,
        imagePreview: employee.image || null
      });
    } else {
      resetForm();
    }
  }, [employee, show]);

  const resetForm = () => {
    setFormData({
      name: '',
      gender: 'Male',
      dob: '',
      state: '',
      isActive: true,
      image: null,
      imagePreview: null
    });
    setErrors({});
    setImageFile(null);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.dob) {
      newErrors.dob = 'Date of Birth is required';
    }
    
    if (!formData.state) {
      newErrors.state = 'State is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        setErrors(prev => ({ ...prev, image: 'Image must be less than 2MB' }));
        return;
      }

      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, image: 'File must be an image' }));
        return;
      }

      setImageFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({
          ...prev,
          imagePreview: reader.result,
          image: reader.result
        }));
      };
      reader.readAsDataURL(file);
      
      if (errors.image) {
        setErrors(prev => ({ ...prev, image: '' }));
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const employeeData = {
        ...formData,
        id: employee ? employee.id : Date.now()
      };
      
      if (imageFile) {
        // In a real app, you would upload the file to a server
        // For now, we'll store the data URL
        employeeData.image = formData.image;
      }
      
      onSubmit(employeeData);
      handleClose();
      resetForm();
    }
  };

  const handleCloseModal = () => {
    handleClose();
    resetForm();
  };

  return (
    <Modal show={show} onHide={handleCloseModal} size="lg" centered>
      <Modal.Header closeButton>
        <Modal.Title>{employee ? 'Edit Employee' : 'Add New Employee'}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <Row>
            <Col md={4} className="text-center">
              <div className="mb-3">
                {formData.imagePreview ? (
                  <Image
                    src={formData.imagePreview}
                    roundedCircle
                    width={150}
                    height={150}
                    className="border mb-3"
                    alt="Preview"
                  />
                ) : (
                  <div className="border rounded-circle d-flex align-items-center justify-content-center mb-3"
                       style={{ width: 150, height: 150, backgroundColor: '#f8f9fa' }}>
                    <span className="text-muted">No Image</span>
                  </div>
                )}
                <Form.Group>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    isInvalid={!!errors.image}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.image}
                  </Form.Control.Feedback>
                </Form.Group>
              </div>
            </Col>
            <Col md={8}>
              <Form.Group className="mb-3">
                <Form.Label>Full Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  isInvalid={!!errors.name}
                  placeholder="Enter full name"
                />
                <Form.Control.Feedback type="invalid">
                  {errors.name}
                </Form.Control.Feedback>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date of Birth *</Form.Label>
                    <Form.Control
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      isInvalid={!!errors.dob}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.dob}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>State *</Form.Label>
                <Form.Select
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  isInvalid={!!errors.state}
                >
                  <option value="">Select a state</option>
                  {states.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </Form.Select>
                <Form.Control.Feedback type="invalid">
                  {errors.state}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Check
                  type="switch"
                  id="status-switch"
                  label="Active"
                  name="isActive"
                  checked={formData.isActive}
                  onChange={handleChange}
                />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Cancel
          </Button>
          <Button variant="primary" type="submit">
            {employee ? 'Update' : 'Save'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
};

export default EmployeeForm;