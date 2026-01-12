import React, { useState } from 'react';
import { Navbar, Nav, Container, Button, Dropdown, Badge, Image } from 'react-bootstrap';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faSignOutAlt, faUserCircle, faHome, 
  faUsers, faChartBar, faCog, faBell,
  faChevronDown, faUserTie, faSun, faMoon
} from '@fortawesome/free-solid-svg-icons';
import { authService } from '../../services/authService';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUser = authService.getCurrentUser();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications] = useState([
    { id: 1, text: 'New employee added', time: '5 min ago', read: false },
    { id: 2, text: 'Profile update required', time: '2 hours ago', read: true },
    { id: 3, text: 'Weekly report ready', time: '1 day ago', read: true }
  ]);
  
  const unreadNotifications = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark-mode');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <Navbar expand="lg" className={`navbar-main ${darkMode ? 'dark-mode' : ''}`}>
        <Container fluid className="px-4">
          {/* Brand Logo */}
          <Navbar.Brand as={Link} to="/dashboard" className="d-flex align-items-center">
            <div className="logo-wrapper me-2">
              <div className="logo-icon">
                <FontAwesomeIcon icon={faUserTie} />
              </div>
            </div>
            <div>
              <span className="brand-text fw-bold">EmployeePro</span>
              <small className="tagline d-block">Management Suite</small>
            </div>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbarScroll" className="border-0">
            <span className="navbar-toggler-icon-custom"></span>
          </Navbar.Toggle>

          <Navbar.Collapse id="navbarScroll">
            {/* Navigation Links */}
            <Nav className="mx-auto my-2 my-lg-0">
              <Nav.Link 
                as={Link} 
                to="/dashboard" 
                className={`nav-link-custom mx-2 ${isActive('/dashboard') ? 'active' : ''}`}
              >
                <FontAwesomeIcon icon={faHome} className="me-2" />
                Dashboard
                {isActive('/dashboard') && <span className="active-indicator"></span>}
              </Nav.Link>
              
              <Nav.Link 
             
                to="/employees" 
                className={`nav-link-custom mx-2 ${isActive('/employees') ? 'active' : ''}`}
              >
                <FontAwesomeIcon icon={faUsers} className="me-2" />
                Employees
                {isActive('/employees') && <span className="active-indicator"></span>}
              </Nav.Link>
              
              <Nav.Link 
             
                to="/analytics" 
                className={`nav-link-custom mx-2 ${isActive('/analytics') ? 'active' : ''}`}
              >
                <FontAwesomeIcon icon={faChartBar} className="me-2" />
                Analytics
                {isActive('/analytics') && <span className="active-indicator"></span>}
              </Nav.Link>
              
              <Nav.Link 
               
                to="/settings" 
                className={`nav-link-custom mx-2 ${isActive('/settings') ? 'active' : ''}`}
              >
                <FontAwesomeIcon icon={faCog} className="me-2" />
                Settings
                {isActive('/settings') && <span className="active-indicator"></span>}
              </Nav.Link>
            </Nav>

            {/* Right Side Actions */}
            <div className="d-flex align-items-center gap-3">
              {/* Dark Mode Toggle */}
          

              {/* Notifications */}
              <Dropdown align="end">
                <Dropdown.Toggle variant="link" className="position-relative p-0">
                  <div className="notification-wrapper">
                    <FontAwesomeIcon icon={faBell} className="notification-icon" />
                    {unreadNotifications > 0 && (
                      <Badge pill bg="danger" className="notification-badge">
                        {unreadNotifications}
                      </Badge>
                    )}
                  </div>
                </Dropdown.Toggle>

                <Dropdown.Menu className="notification-dropdown">
                  <Dropdown.Header className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold">Notifications</span>
                    <Badge pill bg="primary">{notifications.length}</Badge>
                  </Dropdown.Header>
                  <Dropdown.Divider />
                  {notifications.map(notification => (
                    <Dropdown.Item 
                      key={notification.id} 
                      className={`notification-item ${!notification.read ? 'unread' : ''}`}
                    >
                      <div className="d-flex">
                        <div className="notification-dot"></div>
                        <div className="ms-2">
                          <div className="fw-medium">{notification.text}</div>
                          <small className="text-muted">{notification.time}</small>
                        </div>
                      </div>
                    </Dropdown.Item>
                  ))}
                  <Dropdown.Divider />
                  <Dropdown.Item className="text-center text-primary">
                    View All Notifications
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* User Profile Dropdown */}
              <Dropdown align="end">
                <Dropdown.Toggle variant="link" className="user-dropdown-toggle p-0 d-flex align-items-center">
                  <div className="user-avatar me-2">
                    {currentUser?.profileImage ? (
                      <Image 
                        src={currentUser.profileImage} 
                        roundedCircle 
                        width="36" 
                        height="36"
                        className="avatar-image"
                      />
                    ) : (
                      <div className="avatar-initials">
                        {getInitials(currentUser?.username || 'User')}
                      </div>
                    )}
                  </div>
                  <div className="user-info d-none d-md-block text-start me-2">
                    <div className="user-name fw-medium">{currentUser?.username || 'User'}</div>
                    <small className="user-role text-muted">Administrator</small>
                  </div>
                  <FontAwesomeIcon icon={faChevronDown} className="text-secondary" size="xs" />
                </Dropdown.Toggle>

                <Dropdown.Menu className="user-dropdown">
                  <Dropdown.Header>
                    <div className="d-flex align-items-center">
                      <div className="user-avatar me-2">
                        {currentUser?.profileImage ? (
                          <Image 
                            src={currentUser.profileImage} 
                            roundedCircle 
                            width="48" 
                            height="48"
                            className="avatar-image"
                          />
                        ) : (
                          <div className="avatar-initials-lg">
                            {getInitials(currentUser?.username || 'User')}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="fw-bold">{currentUser?.username || 'User'}</div>
                        <small className="text-muted">admin@employeepro.com</small>
                      </div>
                    </div>
                  </Dropdown.Header>
                  <Dropdown.Divider />
                  <Dropdown.Item  to="/profile">
                    <FontAwesomeIcon icon={faUserCircle} className="me-2" />
                    My Profile
                  </Dropdown.Item>
                  <Dropdown.Item  to="/settings">
                    <FontAwesomeIcon icon={faCog} className="me-2" />
                    Account Settings
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Custom CSS */}
      <style jsx="true">{`
        .navbar-main {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          padding: 0.5rem 0;
          position: sticky;
          top: 0;
          z-index: 1030;
        }

        .logo-wrapper {
          position: relative;
        }

        .logo-icon {
          background: white;
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #667eea;
          font-size: 1.5rem;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
        }

        .brand-text {
          color: white;
          font-size: 1.5rem;
          letter-spacing: 0.5px;
        }

        .tagline {
          color: rgba(255, 255, 255, 0.8);
          font-size: 0.7rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .nav-link-custom {
          color: rgba(255, 255, 255, 0.8) !important;
          padding: 0.75rem 1rem !important;
          border-radius: 8px;
          transition: all 0.3s ease;
          position: relative;
          font-weight: 500;
        }

        .nav-link-custom:hover {
          color: white !important;
          background: rgba(255, 255, 255, 0.1);
          transform: translateY(-2px);
        }

        .nav-link-custom.active {
          color: white !important;
          background: rgba(255, 255, 255, 0.15);
        }

        .active-indicator {
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 20px;
          height: 3px;
          background: white;
          border-radius: 2px;
        }

        .theme-toggle {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .theme-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .theme-icon {
          font-size: 1.2rem;
          transition: transform 0.3s ease;
        }

        .theme-toggle:hover .theme-icon {
          transform: rotate(30deg);
        }

        .notification-wrapper {
          position: relative;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s ease;
          color: white;
        }

        .notification-wrapper:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .notification-icon {
          font-size: 1.2rem;
        }

        .notification-badge {
          position: absolute;
          top: 5px;
          right: 5px;
          font-size: 0.7rem;
          min-width: 18px;
          height: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .notification-dropdown {
          min-width: 300px;
          border: none;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          margin-top: 10px;
        }

        .notification-item {
          padding: 0.75rem 1rem;
          border-left: 3px solid transparent;
          transition: all 0.2s ease;
        }

        .notification-item.unread {
          border-left-color: #667eea;
          background-color: rgba(102, 126, 234, 0.05);
        }

        .notification-item:hover {
          background-color: #f8f9fa;
        }

        .notification-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #667eea;
          margin-top: 8px;
        }

        .user-dropdown-toggle {
          transition: all 0.3s ease;
        }

        .user-dropdown-toggle:hover {
          opacity: 0.9;
        }

        .user-avatar {
          position: relative;
        }

        .avatar-image {
          border: 3px solid rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
        }

        .user-dropdown-toggle:hover .avatar-image {
          border-color: white;
          transform: scale(1.05);
        }

        .avatar-initials {
          width: 36px;
          height: 36px;
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 0.9rem;
          border: 3px solid rgba(255, 255, 255, 0.3);
        }

        .avatar-initials-lg {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 1.2rem;
        }

        .user-name {
          color: white;
          font-size: 0.9rem;
        }

        .user-role {
          font-size: 0.75rem;
        }

        .user-dropdown {
          min-width: 250px;
          border: none;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
          margin-top: 10px;
        }

        .navbar-toggler-icon-custom {
          display: inline-block;
          width: 24px;
          height: 2px;
          background: white;
          position: relative;
          transition: all 0.3s ease;
        }

        .navbar-toggler-icon-custom::before,
        .navbar-toggler-icon-custom::after {
          content: '';
          position: absolute;
          width: 24px;
          height: 2px;
          background: white;
          left: 0;
          transition: all 0.3s ease;
        }

        .navbar-toggler-icon-custom::before {
          top: -8px;
        }

        .navbar-toggler-icon-custom::after {
          bottom: -8px;
        }

        .navbar-toggler[aria-expanded="true"] .navbar-toggler-icon-custom {
          background: transparent;
        }

        .navbar-toggler[aria-expanded="true"] .navbar-toggler-icon-custom::before {
          transform: rotate(45deg);
          top: 0;
        }

        .navbar-toggler[aria-expanded="true"] .navbar-toggler-icon-custom::after {
          transform: rotate(-45deg);
          bottom: 0;
        }

        /* Dark Mode Styles */
        .dark-mode .navbar-main {
          background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
        }

        .dark-mode .nav-link-custom {
          color: rgba(255, 255, 255, 0.9) !important;
        }

        .dark-mode .notification-dropdown,
        .dark-mode .user-dropdown {
          background: #2d3748;
          border-color: #4a5568;
        }

        .dark-mode .notification-item:hover {
          background-color: #4a5568;
        }

        .dark-mode .dropdown-item {
          color: #e2e8f0;
        }

        .dark-mode .dropdown-item:hover {
          background-color: #4a5568;
          color: white;
        }

        .dark-mode .dropdown-header {
          color: #a0aec0;
        }

        .dark-mode .text-muted {
          color: #a0aec0 !important;
        }

        @media (max-width: 992px) {
          .nav-link-custom {
            margin: 0.25rem 0;
          }
          
          .user-info {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
};

export default Header;