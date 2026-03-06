import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Briefcase, Mail } from 'lucide-react';
import './side-menu.css';

export default function SideMenu() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    
    const menuItems = [
        {
            title: "About",
            path: '/about',
            icon: <Home size={20} />
        },
        {
            title: "Experience",
            path: '/experience',
            icon: <Briefcase size={20} />
        },
        {
            title: "Leave a message",
            path: '/messages',
            icon: <Mail size={20} />
        }
    ];

    function onMenuItemClick(path: string) {
        navigate(path);
    }

    return (
        <ul className='sider-menu-container'>
            {menuItems.map((v) => (
                <li 
                    key={v.path} 
                    onClick={() => onMenuItemClick(v.path)} 
                    className={`menu-item ${pathname === v.path ? 'active' : ''}`}
                >
                    <span className="menu-icon">{v.icon}</span>
                    {v.title}
                </li>
            ))}
        </ul>
    );
}
