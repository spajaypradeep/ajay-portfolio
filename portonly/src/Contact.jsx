import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Placeholder for form handling logic (e.g., EmailJS or Formspree)
    alert(`Thanks for reaching out, ${formData.name}! Your placeholder form submitted successfully.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Container className="py-5" style={{ minHeight: '80vh' }}>
      {/* Section Title */}
      <h2 className="text-center fw-bold mb-5 display-5 themed-text">Contact Me</h2>

      <Row className="g-5 align-items-center">
        {/* Left Side: Contact Info */}
        <Col lg={5} className="text-start">
          <h3 className="h4 fw-bold mb-3 themed-text">Let's connect</h3>
          <p className="text-muted mb-4" style={{ lineHeight: '1.6' }}>
            I'm currently looking for new opportunities, freelance work, or open-source collaborations. Drop me a line if you want to chat about web apps, extensions, or SaaS architecture!
          </p>

          <div className="d-flex flex-column gap-4 mt-4">
            <div className="d-flex align-items-center gap-3">
              <div className="fs-3 text-primary themed-bg border rounded-circle d-flex align-items-center justify-content-center" style={{ width: '55px', height: '55px' }}>
                <i className="bi bi-envelope-at-fill"></i>
              </div>
              <div>
                <div className="text-muted small">Email Me</div>
                <a href="mailto:spajaypradeep@gmail.com.com" className="fw-semibold text-decoration-none themed-text">ajay@example.com</a>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="fs-3 text-primary themed-bg border rounded-circle d-flex align-items-center justify-content-center" style={{ width: '55px', height: '55px' }}>
                <i className="bi bi-geo-alt-fill"></i>
              </div>
              <div>
                <div className="text-muted small">Location</div>
                <div className="fw-semibold themed-text">Chennai, India</div>
              </div>
            </div>
          </div>
        </Col>

        {/* Right Side: Interactive Form */}
        <Col lg={7}>
          <div 
            className="p-4 p-md-5 rounded-4 shadow-sm border text-start"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
          >
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-4" controlId="formName">
                <Form.Label className="fw-semibold small themed-text">Your Name</Form.Label>
                <Form.Control 
                  type="text" 
                  placeholder="Enter your name" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="p-3 custom-form-input"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formEmail">
                <Form.Label className="fw-semibold small themed-text">Email Address</Form.Label>
                <Form.Control 
                  type="email" 
                  placeholder="name@example.com" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="p-3 custom-form-input"
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formMessage">
                <Form.Label className="fw-semibold small themed-text">Message</Form.Label>
                <Form.Control 
                  as="textarea" 
                  rows={4} 
                  placeholder="Tell me about your project..." 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="p-3 custom-form-input"
                />
              </Form.Group>

              <Button variant="primary" type="submit" className="w-100 py-3 fw-bold fs-6 rounded-3 mt-2">
                Send Message <i className="bi bi-send-fill ms-2"></i>
              </Button>
            </Form>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default Contact;