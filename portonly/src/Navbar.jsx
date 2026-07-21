import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

function NavigationBar() {
  // State to track if dark mode is active
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Effect to apply the data-theme attribute to the HTML element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, [isDarkMode]);

  return (
    <Navbar expand="lg" className="border-bottom shadow-sm sticky-top themed-bg">
      <Container fluid className="px-4">
        <Navbar.Brand href="#home" className="fw-bold text-primary fs-4">
          Portfolio
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" className={isDarkMode ? 'navbar-dark' : ''} />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto fw-semibold gap-3 align-items-center">
            <Nav.Link href="#home" className="themed-text">Home</Nav.Link>
            <Nav.Link href="#skills" className="themed-text">Skills</Nav.Link>
            <Nav.Link href="#projects" className="themed-text">Projects</Nav.Link>
            
            {/* Theme Toggle Button */}
            <Button 
              variant={isDarkMode ? "outline-warning" : "outline-dark"} 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="d-flex align-items-center justify-content-center p-2 rounded-circle"
              style={{ width: '40px', height: '40px' }}
            >
              <i className={isDarkMode ? "bi bi-sun-fill" : "bi bi-moon-stars-fill"}></i>
            </Button>

            <Nav.Link href="#contact" className="btn btn-outline-primary px-3 themed-text ms-2">
              Contact Me
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;