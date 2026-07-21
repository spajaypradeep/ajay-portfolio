import React from 'react';
import { Row, Col, Button, Container } from 'react-bootstrap';

function Hero() {
  return (
    <Container className="d-flex align-items-center" style={{ minHeight: '85vh' }}>
      <Row className="align-items-center w-100 py-5">
        
        {/* Left Side: Text Content */}
        <Col md={7} className="text-start pe-md-5">
          <span className="text-primary fw-bold fs-5 mb-2 d-block tracking-wide">
            Hi, my name is
          </span>
          <h1 className="display-3 fw-bold mb-3" style={{ lineHeight: 1.1 }}>
            Ajay.
          </h1>
          <h2 className="display-4 fw-bold text-muted mb-4" style={{ lineHeight: 1.1 }}>
            I build sleek web experiences.
          </h2>
          <p className="lead text-muted mb-5" style={{ maxWidth: '540px' }}>
            I am a frontend developer specialized in crafting clean, high-performance user interfaces. Currently, I focus on building responsive web applications using modern React and Bootstrap layouts.
          </p>
          <div className="d-flex gap-3">
            <a href="#projects" className="btn btn-primary btn-lg px-4 py-2 fw-semibold">
              View My Work
            </a>
            <a href="#contact" className="btn btn-outline-primary btn-lg px-4 py-2 fw-semibold">
              Let's Talk
            </a>
          </div>
        </Col>

        {/* Right Side: Visual Placeholder */}
        <Col md={5} className="text-center mt-5 mt-md-0 d-none d-md-block">
          <div 
            className="themed-bg rounded-circle shadow-lg mx-auto d-flex align-items-center justify-content-center border"
            style={{ 
              width: '320px', 
              height: '320px',
              borderWidth: '2px'
            }}
          >
            {/* A clean developer icon placeholder until you want to drop in your own image */}
            <i className="bi bi-code-slash text-primary" style={{ fontSize: '6rem' }}></i>
          </div>
        </Col>

      </Row>
    </Container>
  );
}

export default Hero;