import React from 'react';
import SocialSidebar from './SocialSidebar.jsx';
import NavigationBar from './Navbar.jsx';
import Hero from './Hero.jsx';
import Skills from './Skills.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx'; // Import the new Contact component

function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <SocialSidebar />

      <div className="ps-md-5" style={{ marginLeft: '20px' }}>
        <NavigationBar />

        {/* Home Section */}
        <div id="home">
          <Hero />
        </div>

        {/* Skills Section */}
        <div id="skills">
          <Skills />
        </div>

        {/* Projects Section */}
        <div id="projects">
          <Projects />
        </div>

        {/* Contact Section */}
        <div id="contact">
          <Contact />
        </div>

      </div>
    </div>
  );
}

export default App;