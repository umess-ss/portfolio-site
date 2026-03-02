import { FiExternalLink, FiGithub } from 'react-icons/fi';

const projects = [
    {
        title: 'Blind Vision – Voice Guided Object Detection',
        description:
            'Integrated YOLO and MIDAS models for real-time object detection and depth estimation for assistive navigation. Optimized for high efficiency and low latency on mobile.',
        tags: ['YOLO', 'MIDAS', 'Python', 'Deep Learning'],
        github: 'https://github.com/umess-ss',
    },
    {
        title: 'Paralysis Patient Health Monitor',
        description:
            'Comprehensive health monitoring system using Arduino with flex sensors and accelerometers. Features real-time biometric tracking and emergency alert systems.',
        tags: ['Arduino', 'Sensors', 'IoT', 'C++'],
        github: 'https://github.com/umess-ss',
    },
    {
        title: 'Trading Dashboard',
        description:
            'Real-time trading dashboard with Docker for containerized deployment and CI/CD via GitHub Actions. Built UI with React and Lightweight Charts.',
        tags: ['React', 'Docker', 'CI/CD', 'GitHub Actions'],
        github: 'https://github.com/umess-ss',
    },
    {
        title: 'Backend Portfolio',
        description:
            'Collection of backend projects including Django-based applications and E-commerce architectures. Focus on clean, modular code with collaborative version control.',
        tags: ['Django', 'REST API', 'PostgreSQL', 'Git'],
        github: 'https://github.com/umess-ss',
    },
];

function Projects() {
    return (
        <section id="projects" className="projects">
            <div className="section__container">
                <h2 className="section__title">Projects</h2>
                <div className="projects__grid">
                    {projects.map((project) => (
                        <div key={project.title} className="projects__card">
                            <div className="projects__card-header">
                                <h3 className="projects__card-title">{project.title}</h3>
                                <div className="projects__card-links">
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                                            <FiGithub size={18} />
                                        </a>
                                    )}
                                    {project.live && (
                                        <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                                            <FiExternalLink size={18} />
                                        </a>
                                    )}
                                </div>
                            </div>
                            <p className="projects__card-description">{project.description}</p>
                            <div className="projects__card-tags">
                                {project.tags.map((tag) => (
                                    <span key={tag} className="projects__tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;
