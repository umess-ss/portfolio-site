import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';

function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="section__container">
                <h2 className="section__title">Get In Touch</h2>
                <p className="contact__subtitle">
                    I'm currently looking for new opportunities. Whether you have a question
                    or just want to say hi, feel free to reach out!
                </p>

                <div className="contact__grid">
                    <a href="mailto:ums.rbc07@gmail.com" className="contact__card">
                        <FiMail size={28} />
                        <h3>Email</h3>
                        <p>ums.rbc07@gmail.com</p>
                    </a>

                    <a href="tel:+9779816386181" className="contact__card">
                        <FiPhone size={28} />
                        <h3>Phone</h3>
                        <p>+977 9816386181</p>
                    </a>

                    <div className="contact__card">
                        <FiMapPin size={28} />
                        <h3>Location</h3>
                        <p>Kalanki, Kathmandu</p>
                    </div>

                    <a href="https://github.com/umess-ss" target="_blank" rel="noopener noreferrer" className="contact__card">
                        <FiGithub size={28} />
                        <h3>GitHub</h3>
                        <p>github.com/umess-ss</p>
                    </a>

                    <a href="https://linkedin.com/in/umeshrajbanshi" target="_blank" rel="noopener noreferrer" className="contact__card">
                        <FiLinkedin size={28} />
                        <h3>LinkedIn</h3>
                        <p>umeshrajbanshi</p>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Contact;
