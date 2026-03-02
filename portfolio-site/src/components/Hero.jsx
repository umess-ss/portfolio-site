import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';

function Hero() {
    return (
        <section id="hero" className="hero">
            <div className="hero__content">
                <p className="hero__greeting">Hello, I'm</p>
                <h1 className="hero__name">Umesh Rajbanshi</h1>
                <h2 className="hero__title">Full Stack Developer & Electronics Engineer</h2>
                <p className="hero__description">
                    Building scalable software solutions with a strong foundation in system architecture.
                    Passionate about bridging hardware and software through clean, modular code.
                </p>

                <div className="hero__cta">
                    <a href="#projects" className="btn btn--primary">View My Work</a>
                    <a href="#contact" className="btn btn--outline">Get In Touch</a>
                </div>

                <div className="hero__socials">
                    <a href="https://github.com/umess-ss" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                        <FiGithub size={22} />
                    </a>
                    <a href="https://linkedin.com/in/umeshrajbanshi" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                        <FiLinkedin size={22} />
                    </a>
                    <a href="mailto:ums.rbc07@gmail.com" aria-label="Email">
                        <FiMail size={22} />
                    </a>
                </div>
            </div>

            <a href="#about" className="hero__scroll-indicator" aria-label="Scroll down">
                <FiArrowDown size={20} />
            </a>
        </section>
    );
}

export default Hero;
