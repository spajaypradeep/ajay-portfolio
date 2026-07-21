import React from 'react';

function SocialSidebar() {
  return (
    <div 
      className="position-fixed d-none d-md-flex flex-column align-items-center justify-content-between border-end shadow-sm themed-bg" 
      style={{ 
        top: 0, 
        left: 0, 
        height: '100vh', 
        width: '70px', 
        zIndex: 1000,
        paddingTop: '30px',
        paddingBottom: '30px'
      }}
    >
      <div className="d-flex flex-column align-items-center fw-bold fs-4 text-primary text-uppercase" style={{ letterSpacing: '2px', gap: '4px' }}>
        <span>A</span><span>J</span><span>A</span><span>Y</span>
      </div>

      <div className="d-flex flex-column align-items-center gap-4">
        <a href="https://github.com" target="_blank" rel="noreferrer" className="themed-text fs-4"><i className="bi bi-github"></i></a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-primary fs-4"><i className="bi bi-linkedin"></i></a>
        <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-info fs-4"><i className="bi bi-twitter-x"></i></a>
      </div>
    </div>
  );
}

export default SocialSidebar;