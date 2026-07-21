import React, { useState } from 'react';
import { Container, Row, Col, Button, ProgressBar } from 'react-bootstrap';

function Skills() {
  const skillsData = [
    { name: 'HTML/CSS', level: 95, category: 'Frontend', icon: 'bi-code-slash text-danger' },
    { name: 'JavaScript', level: 80, category: 'Frontend', icon: 'bi-filetype-js text-warning' },
    // Using a direct official SVG path for React to ensure it renders perfectly
    { 
      name: 'React', 
      level: 70, 
      category: 'Frontend', 
      isSvg: true,
      svg: (
        <svg viewBox="-11.5 -10.23174 23 20.46348" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <title>React Logo</title>
          <circle cx="0" cy="0" r="2.05" fill="#00d8ff"/>
          <g stroke="#00d8ff" strokeWidth="1" filter="url(#a)">
            <ellipse rx="11" ry="4.2"/>
            <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
            <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
          </g>
        </svg>
      )
    },
    { name: 'TypeScript', level: 25, category: 'Frontend', icon: 'bi-filetype-tsx text-primary' },
    { name: 'Tailwind CSS', level: 80, category: 'Frontend', icon: 'bi-filetype-css text-info' },
    { name: 'Next.js', level: 20, category: 'Frontend', icon: 'bi-globe text-primary' },
    { name: 'Node.js', level: 30, category: 'Backend', icon: 'bi-server text-success' },
    { name: 'Express', level: 25, category: 'Backend', icon: 'bi-cpu text-muted' },
    { name: 'MongoDB', level: 50, category: 'Backend', icon: 'bi-database-fill text-success' },
    { name: 'PostgreSQL', level: 0, category: 'Backend', icon: 'bi-database text-primary' },
    { name: 'GraphQL', level: 0, category: 'Backend', icon: 'bi-diagram-3 text-pink' },
    { name: 'Git/GitHub', level: 90, category: 'Tools', icon: 'bi-github text-emphasis' },
    { name: 'Docker', level: 25, category: 'Tools', icon: 'bi-box-seam text-info' },
    { name: 'Figma', level: 70, category: 'Tools', icon: 'bi-vector-pen text-warning' },
    { name: 'VS Code', level: 95, category: 'Tools', icon: 'bi-terminal text-primary' }
  ];

  const [activeFilter, setActiveFilter] = useState('All');

  const filteredSkills = activeFilter === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeFilter);

  return (
    <Container className="py-5" style={{ minHeight: '85vh' }}>
      <h2 className="text-center fw-bold mb-4 display-5 themed-text">My Skills</h2>

      <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap">
        {['All', 'Frontend', 'Backend', 'Tools'].map((cat) => (
          <Button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-4 py-2 rounded-pill border-0 transition-all ${
              activeFilter === cat ? 'bg-primary text-white shadow' : 'bg-transparent text-muted fw-semibold'
            }`}
            style={{
              backgroundColor: activeFilter === cat ? '#a855f7' : 'transparent',
              fontSize: '0.95rem'
            }}
          >
            {cat}
          </Button>
        ))}
      </div>

      <Row className="g-4">
        {filteredSkills.map((skill, index) => (
          <Col key={index} xs={12} sm={6} md={4}>
            <div 
              className="p-4 rounded-4 shadow-sm h-100 border text-start d-flex flex-column justify-content-between transition-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)'
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div className="fw-bold fs-5 themed-text">
                  {skill.name}
                </div>
                <div className="fs-3 d-flex align-items-center">
                  {/* Conditional rendering: if it's an SVG, render the SVG asset, else use the Bootstrap icon class */}
                  {skill.isSvg ? skill.svg : <i className={`bi ${skill.icon}`}></i>}
                </div>
              </div>

              <div>
                <ProgressBar 
                  now={skill.level} 
                  className="rounded-pill mb-2 skill-bar-progress" 
                  style={{ height: '6px', backgroundColor: '#212529' }}
                />
                <div className="text-end text-muted small fw-semibold">
                  {skill.level}%
                </div>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Skills;