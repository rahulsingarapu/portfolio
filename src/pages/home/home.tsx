import profilePic from '../../assets/IMG_0147.jpeg';
import { Download, Mail, Linkedin, Phone } from 'lucide-react';
import './home.css';

export default function Home() {
    return (
        <div className='home-container'>
            <section className='hero-section'>
                <div className='hero-content'>
                    <div className='title-wrapper'>
                        <h1 className='main-title'>Rahul Singarapu</h1>
                    </div>
                    <div className='role-badge'>
                        Full Stack Engineer | ERP Systems | REST API | ReactJS & Node.js
                    </div>
                    
                    <p className='hero-description'>
                        I am a Full Stack Engineer with over 5 years of experience specializing in building scalable applications utilizing ReactJS, Node.js, NestJS, and TypeScript. I possess strong backend skills in REST API development, background job processing, and ERP systems.
                    </p>

                    <div className='contact-info'>
                        <a href="mailto:rahulsingarapu092@gmail.com" className='contact-item'>
                            <Mail size={18} /> rahulsingarapu092@gmail.com
                        </a>
                        <a href="tel:+917036784473" className='contact-item'>
                            <Phone size={18} /> +91-7036784473
                        </a>
                        <a href="https://www.linkedin.com/in/rahul-singarapu-625b2329a/" target="_blank" rel="noopener noreferrer" className='contact-item'>
                            <Linkedin size={18} /> LinkedIn
                        </a>
                    </div>

                    <div className='action-buttons'>
                        <a href="/resume.pdf" download="Rahul_Singarapu_Resume.pdf" className='primary-btn' style={{textDecoration: 'none'}}>
                            <Download size={20} />
                            Download Resume
                        </a>
                        <button className='secondary-btn' onClick={() => document.getElementById('projects')?.scrollIntoView({behavior: 'smooth'})}>
                            View Projects
                        </button>
                    </div>
                </div>

                <div className='hero-image-wrapper'>
                    <div className='image-glass-frame'>
                        <img className='profile-pic' src={profilePic} alt="Rahul Singarapu" />
                        <div className='glow-effect'></div>
                    </div>
                </div>
            </section>

            <section className='skills-section glass-panel'>
                <h2>Technical Skills</h2>
                <div className='skills-grid'>
                    {['React', 'Node.js', 'NestJS', 'TypeScript', 'REST', 'Redis', 'ERP', 'Redux', 'ANTD', 'Express.js', 'Postman', 'JavaScript', 'Puppeteer', 'Selenium', 'Git', 'Playwright'].map((skill) => (
                        <div key={skill} className='skill-tag'>
                            {skill}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
