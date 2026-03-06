import './top-menu.css'

interface TopMenuProps {
    activeSection?: string;
    isMobile?: boolean;
    onClickMobile?: () => void;
}

export default function TopMenu({ activeSection, isMobile, onClickMobile }: TopMenuProps) {
    const scrollTo = (id: string, e: React.MouseEvent) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
        }
        if (onClickMobile) {
            onClickMobile();
        }
    };

    return (
        <div className={`top-menu-container ${isMobile ? 'mobile-menu-style' : ''}`}>
            <ul>
                <li><a href="#about" onClick={(e) => scrollTo('about', e)} className={activeSection === 'about' ? 'active-link' : ''}>About</a></li>
                <li><a href="#experience" onClick={(e) => scrollTo('experience', e)} className={activeSection === 'experience' ? 'active-link' : ''}>Experience</a></li>
                <li><a href="#projects" onClick={(e) => scrollTo('projects', e)} className={activeSection === 'projects' ? 'active-link' : ''}>Projects</a></li>
                <li><a href="#messages" onClick={(e) => scrollTo('messages', e)} className={activeSection === 'messages' ? 'active-link' : ''}>Leave a Message</a></li>
            </ul>
        </div>
    )
}
