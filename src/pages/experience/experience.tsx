import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import './experience.css';

const experiences = [
    {
        company: "Schemax Tech",
        role: "Full Stack Developer",
        date: "11/2021 - Present",
        description: "ERP systems & Logistics",
        achievements: [
            "Worked on implementation of Sales, Warehouse, and Logistics modules under guidance of senior developers",
            "Developed REST API endpoints using NestJS for order creation, updates, and status tracking",
            "Built UI components using ReactJS and Ant Design for internal operational workflows",
            "Integrated WhatsApp notification APIs to send automated updates for order and logistics events",
            "Fixed production bugs and improved API stability through better validation and error handling"
        ]
    },
    {
        company: "Schemax Tech",
        role: "Full Stack Developer",
        date: "11/2021",
        description: "Canteen Management System for Sandhya Aqua",
        achievements: [
            "Designed and developed a complete Canteen Management System from scratch",
            "Owned complete design, development, and deployment",
            "Built UI components using ReactJS and Ant Design for dashboards and reports",
            "Improved operational efficiency by digitizing manual canteen process"
        ]
    },
    {
        company: "Shahi Exports",
        role: "Full Stack Developer",
        date: "Previous",
        description: "Gate Pass/Delivery Challan Management System",
        achievements: [
            "Led requirement gathering directly with users and implemented end-to-end workflows",
            "Build REST APIs and UI screens for gate pass creation, approval, dispatch and receipt confirmation",
            "Enabled audit-friendly tracking and reports for inter-unit transfers"
        ]
    },
    {
        company: "Xpparel",
        role: "Full Stack Developer",
        date: "Previous",
        description: "Textile Supply Chain ERP project",
        achievements: [
            "Owning development of Integrations",
            "Implemented background job processing using BullJS and Redis for asynchronous operations",
            "Improved application responsiveness by moving heavy synchronous processes to background workers",
            "Actively involved in architectural discussions, performance tuning, and production issue resolution"
        ]
    },
    {
        company: "Parallel / Ad-hoc",
        role: "Developer",
        date: "Previous",
        description: "Web Automation Solutions",
        achievements: [
            "Developed browser automation scripts to handle repetitive tasks (form submissions, data fetching)",
            "Implemented basic error handling and retries to improve reliability of automation workflows"
        ]
    }
];

export default function Experience() {
    return (
        <div className='experience-container'>
            <div className='experience-header'>
                <h1 className='page-title'>Professional Experience</h1>
                <p className='page-subtitle'>A track record of building and scaling enterprise applications.</p>
            </div>

            <div className='timeline-container'>
                {experiences.map((exp, index) => (
                    <div key={index} className='timeline-item glass-panel'>
                        <div className='timeline-dot'>
                            <Briefcase size={20} />
                        </div>
                        
                        <div className='timeline-content'>
                            <div className='exp-header'>
                                <div className='role-company'>
                                    <h2>{exp.role}</h2>
                                    <h3 className='company-name'>@ {exp.company}</h3>
                                </div>
                                <div className='exp-date'>
                                    <Calendar size={16} />
                                    <span>{exp.date}</span>
                                </div>
                            </div>
                            
                            <div className='exp-focus'>
                                {exp.description}
                            </div>

                            <ul className='achievements-list'>
                                {exp.achievements.map((achieve, i) => (
                                    <li key={i}>
                                        <CheckCircle2 size={16} className='check-icon' />
                                        <span>{achieve}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
