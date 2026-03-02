function About() {
    return (
        <section id="about" className="about">
            <div className="section__container">
                <h2 className="section__title">About Me</h2>
                <div className="about__content">
                    <div className="about__text">
                        <p>
                            I'm <strong>Umesh Kumar Rajbanshi</strong>, a dedicated developer and Electronics &
                            Communication Engineering graduate from ACEM, Kathmandu. I have a strong foundation in
                            system architecture with a growing focus on integrating hardware with scalable software solutions.
                        </p>
                        <p>
                            I pride myself on a disciplined approach to debugging and error handling, ensuring
                            project stability through effective version control and CI/CD workflows. Currently
                            expanding my toolkit with containerization and cloud operations.
                        </p>
                        <p>
                            When I'm not coding, I'm researching AI/ML applications or contributing to open source
                            projects. I believe in writing clean, modular code and maintaining high standards in
                            technical project management.
                        </p>
                    </div>

                    <div className="about__details">
                        <div className="about__detail-item">
                            <span className="about__detail-label">Location</span>
                            <span className="about__detail-value">Kalanki, Kathmandu</span>
                        </div>
                        <div className="about__detail-item">
                            <span className="about__detail-label">Education</span>
                            <span className="about__detail-value">B.E. in Electronics & Communication</span>
                        </div>
                        <div className="about__detail-item">
                            <span className="about__detail-label">Email</span>
                            <span className="about__detail-value">ums.rbc07@gmail.com</span>
                        </div>
                        <div className="about__detail-item">
                            <span className="about__detail-label">Languages</span>
                            <span className="about__detail-value">English, Nepali</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;
