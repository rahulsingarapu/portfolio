import './projects.css';
import shrimpImg from '../../assets/shrimp_aqua_illo.png';
import canteenImg from '../../assets/canteen_illo.png';
import garmentImg from '../../assets/garment_logistics_illo.png';
import textileImg from '../../assets/textile_erp_illo.png';

const projectList = [
    {
        title: "Sandhya Aqua System",
        image: shrimpImg,
    },
    {
        title: "Canteen Management",
        image: canteenImg,
    },
    {
        title: "Shahi Gate Pass / DC",
        image: garmentImg,
    },
    {
        title: "Xpparel ERP Logistics",
        image: textileImg,
    }
];

export default function Projects() {
    return (
        <div className='projects-container'>
            <div className='projects-header'>
                <h1 className='page-title'>Key Projects</h1>
                <p className='page-subtitle'>A visual overview of the major domains I've worked in.</p>
            </div>

            <div className='projects-grid-simple'>
                {projectList.map((project, idx) => (
                    <div key={idx} className='project-square-card glass-panel'>
                        <div className='project-image-wrapper'>
                            <img src={project.image} alt={project.title} className='project-image' />
                        </div>
                        <div className='project-title-bar'>
                            <h3 className='project-simple-title'>{project.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
