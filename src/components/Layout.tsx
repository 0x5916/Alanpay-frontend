import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTachometerAlt,
  faPlusCircle,
  faMinusCircle,
  faExchangeAlt,
  faHistory,
  faQrcode,
  faSignOutAlt,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { useAuth } from '../context/AuthContext';
import type { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  // If user is not authenticated, show children without navigation
  if (!user) {
    return (
      <div className="min-vh-100 bg-light">
        <Container fluid className="py-4">
          {children}
        </Container>
      </div>
    );
  }

  return (
    <div className="min-vh-100 bg-light">
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
        <Container>
          <LinkContainer to="/dashboard">
            <Navbar.Brand>
              AlanPay
            </Navbar.Brand>
          </LinkContainer>
          
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <LinkContainer to="/dashboard">
                <Nav.Link>
                  <FontAwesomeIcon icon={faTachometerAlt} className="me-1" />
                  Dashboard
                </Nav.Link>
              </LinkContainer>

              <LinkContainer to="/qrcode">
                <Nav.Link>
                  <FontAwesomeIcon icon={faQrcode} className="me-1" />
                  QR Code
                </Nav.Link>
              </LinkContainer>

              <LinkContainer to="/quick-pay">
                <Nav.Link>
                  <FontAwesomeIcon icon={faQrcode} className="me-1" />
                  Quick Pay
                </Nav.Link>
              </LinkContainer>
              
              <LinkContainer to="/topup">
                <Nav.Link>
                  <FontAwesomeIcon icon={faPlusCircle} className="me-1" />
                  Top Up
                </Nav.Link>
              </LinkContainer>
              
              <LinkContainer to="/withdraw">
                <Nav.Link>
                  <FontAwesomeIcon icon={faMinusCircle} className="me-1" />
                  Withdraw
                </Nav.Link>
              </LinkContainer>
              
              <LinkContainer to="/transfer">
                <Nav.Link>
                  <FontAwesomeIcon icon={faExchangeAlt} className="me-1" />
                  Transfer
                </Nav.Link>
              </LinkContainer>
              
              <LinkContainer to="/history">
                <Nav.Link>
                  <FontAwesomeIcon icon={faHistory} className="me-1" />
                  History
                </Nav.Link>
              </LinkContainer>
            </Nav>
            
            <Nav>
              <Dropdown align="end">
                <Dropdown.Toggle variant="outline-light" id="user-dropdown">
                  <FontAwesomeIcon icon={faUser} className="me-1" />
                  {user.username}
                </Dropdown.Toggle>
                
                <Dropdown.Menu>
                  <Dropdown.Item onClick={handleLogout}>
                    <FontAwesomeIcon icon={faSignOutAlt} className="me-2" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      
      <Container fluid className="py-4">
        {children}
      </Container>
    </div>
  );
};

export default Layout;
