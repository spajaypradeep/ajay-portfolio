import React from 'react';
import { Container, Row, Col, Badge } from 'react-bootstrap';

function Projects() {
  const projectsData = [
    {
      title: "Advanced Developer Portfolio",
      status: "Live",
      description: "A sleek, single-page professional portfolio built with React and Bootstrap. Features a custom vertical sidebar layout, active filtering systems, and a midnight dark theme toggle.",
      logos: [
        { class: "bi-react text-info", title: "React" },
        { class: "bi-bootstrap-fill text-purple", title: "Bootstrap 5" },
        { class: "bi-filetype-css text-primary", title: "CSS3" },
        { class: "bi-lightning-charge-fill text-warning", title: "Vite" }
      ],
      link: "#home",
      icon: "bi-layout-sidebar-vertical"
    },
    {
      title: "Bicycle Rental Landing Page",
      status: "Live",
      description: "A clean, modern landing page for a local bicycle rental service featuring dynamic fleet browsing, hourly rate calculators, and an instant booking interface.",
      logos: [
        { class: "bi-react text-info", title: "React" },
        { class: "bi-bootstrap-fill text-purple", title: "Bootstrap 5" },
        { class: "bi-filetype-css text-primary", title: "CSS3" }
      ],
      link: "https://spajaypradeep.github.io/Ecoride",
      icon: "bi-bicycle"
    },
    {
      title: "Load Match AI",
      status: "Live",
      description: "An AI-powered load-matching platform designed for MSME cargo transport to optimize route efficiency, lower fuel consumption, and streamline freight logistics.",
      logos: [
        { class: "bi-cpu-fill text-danger", title: "AI/ML" },
        { class: "bi-react text-info", title: "React" },
        { class: "bi-server text-success", title: "Node.js" },
        { class: "bi-truck text-warning", title: "Logistics API" }
      ],
      link: "https://spajaypradeep.github.io/load-match-ai",
      icon: "bi-truck"
    },
    {
      title: "Productivity Chrome Extension",
      status: "In Development",
      description: "An upcoming browser extension aimed at streamlining developer workflows. Planning features like quick snippet saving, custom dark-mode overrides, and focused session timers.",
      logos: [
        { class: "bi-filetype-js text-warning", title: "JavaScript" },
        { class: "bi-google text-danger", title: "Chrome API" },
        { class: "bi-code-slash text-success", title: "HTML/CSS" }
      ],
      link: "#projects",
      icon: "bi-google"
    },

    {
      title: "Micro-SaaS Platform",
      status: "Concept",
      description: "A planned niche software-as-a-service application designed to solve real-world automation tasks. Currently architecting data schemas and building wireframes.",
      logos: [
        { class: "bi-react text-info", title: "React" },
        { class: "bi-server text-success", title: "Node.js" },
        { class: "bi-database-fill text-success", title: "MongoDB" },
        { class: "bi-credit-card-2-front-fill text-primary", title: "Stripe" }
      ],
      link: "#projects",
      icon: "bi-cloud-arrow-up"
    }
  ];

  return (
    <Container className="py-5" style={{ minHeight: '85vh' }}>
      <h2 className="text-center fw-bold mb-5 display-5 themed-text">Projects</h2>

      <Row className="g-4 justify-content-center">
        {projectsData.map((project, index) => (
          <Col key={index} xs={12} md={6} lg={4}>
            <div 
              className="p-4 rounded-4 shadow-sm h-100 border text-start d-flex flex-column justify-content-between transition-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)'
              }}
            >
              <div>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div className="fs-2 text-primary">
                    <i className={`bi ${project.icon}`}></i>
                  </div>
                  <Badge 
                    bg={project.status === "Live" ? "success" : project.status === "In Development" ? "warning text-dark" : "secondary"}
                    className="px-3 py-2 rounded-pill fw-semibold"
                  >
                    {project.status}
                  </Badge>
                </div>

                <h3 className="h4 fw-bold mb-3 themed-text">{project.title}</h3>
                <p className="text-muted mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                  {project.description}
                </p>
              </div>

              <div>
                <div className="d-flex align-items-center gap-3 mb-4 fs-3">
                  {project.logos.map((logo, lIndex) => (
                    <i 
                      key={lIndex} 
                      className={`bi ${logo.class} tech-icon-hover`} 
                      title={logo.title}
                      style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                    ></i>
                  ))}
                </div>
                
                <a 
                  href={project.link} 
                  className={`fw-bold text-decoration-none d-flex align-items-center gap-2 ${project.status === "Live" ? "text-primary" : "text-muted pointer-events-none"}`}
                >
                  {project.status === "Live" ? "View Live Demo" : "Coming Soon"} 
                  <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Projects;