import { useState, useEffect } from 'react';
import TopMenu from '../../components/top-menu/top-menu';
import Home from '../home/home';
import Experience from '../experience/experience';
import Projects from '../projects/projects';
import LeaveAMessage from '../leave-a-message/leave-a-message';
import profilePic from '../../assets/IMG_0147.jpeg';
import { Menu, X } from 'lucide-react';
import './layout.css';

export default function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
      const handleScroll = () => {
          const sections = ['about', 'experience', 'projects', 'messages'];
          let current = 'about';
          
          for (const section of sections) {
              const el = document.getElementById(section);
              if (el) {
                  const rect = el.getBoundingClientRect();
                  if (rect.top <= window.innerHeight / 2.5) {
                      current = section;
                  }
              }
          }
          setActiveSection(current);
      };
      
      const contentArea = document.querySelector('.content-area');
      if (contentArea) {
          contentArea.addEventListener('scroll', handleScroll);
          return () => contentArea.removeEventListener('scroll', handleScroll);
      }
  }, []);

  return (
    <div className='app-wrapper'>
      {/* Top Navbar */}
      <nav className='glass-panel top-navbar'>
        <div className='nav-brand'>
          <div className='logo-container'>
            <img className='brand-logo' src={profilePic} alt="Profile" />
            <span className='brand-name'>Rahul.Dev</span>
          </div>
        </div>
        
        <div className='desktop-nav'>
          <TopMenu activeSection={activeSection} />
        </div>

        <button 
          className='mobile-menu-btn'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} color="white" /> : <Menu size={24} color="white" />}
        </button>
      </nav>

      {/* Mobile Nav Menu Dropdown */}
      {mobileMenuOpen && (
          <div className="glass-panel" style={{ padding: '1rem', borderRadius: '16px', zIndex: 60, marginTop: '10px' }}>
              <TopMenu activeSection={activeSection} isMobile={true} onClickMobile={() => setMobileMenuOpen(false)} />
          </div>
      )}

      {/* Main Layout Area */}
      <div className='main-layout-area'>
        {/* We removed the side menu! */}
        <main className='content-area' style={{ width: '100%', margin: '0 auto', maxWidth: '1000px', display: 'flex', flexDirection: 'column', gap: '4rem', scrollBehavior: 'smooth' }}>
            <section id="about" className="page-section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
                <Home />
            </section>
            
            <section id="experience" className="page-section">
                <Experience />
            </section>
            
            <section id="projects" className="page-section">
                <Projects />
            </section>
            
            <section id="messages" className="page-section" style={{ paddingBottom: '3rem' }}>
                <LeaveAMessage />
            </section>
        </main>
      </div>
    </div>
  );
}
