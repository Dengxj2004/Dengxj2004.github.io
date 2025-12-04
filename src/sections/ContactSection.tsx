import { useState } from 'react';
import { Mail, Github } from 'lucide-react';
import '../styles/Contact.css';

const ContactSection = () => {
    const [copySuccess, setCopySuccess] = useState(false);

    const handleEmailClick = (e: React.MouseEvent) => {
        e.preventDefault();
        navigator.clipboard.writeText('xianjiangdeng06@gmail.com');
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
    };

    return (
        <section className="contact-section">
            <div className="contact-container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="contact-description">
                    Feel free to reach out for collaborations, research discussions, or opportunities!
                </p>

                <div className="contact-icons">
                    <div style={{ position: 'relative' }}>
                        <a
                            href="mailto:xianjiangdeng06@gmail.com"
                            className="contact-icon"
                            onClick={handleEmailClick}
                            aria-label="Email"
                        >
                            <Mail size={32} />
                        </a>
                        {copySuccess && (
                            <span style={{
                                position: 'absolute',
                                top: '-30px',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                background: '#4a90e2',
                                color: 'white',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                fontSize: '12px',
                                whiteSpace: 'nowrap',
                                pointerEvents: 'none'
                            }}>
                                已复制!
                            </span>
                        )}
                    </div>

                    <a
                        href="https://github.com/Dengxj2004"
                        className="contact-icon"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                    >
                        <Github size={32} />
                    </a>

                    <a
                        href="https://orcid.org/0009-0009-8353-5548"
                        className="contact-icon"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="ORCID"
                    >
                        <svg width="32" height="32" viewBox="0 0 256 256" fill="currentColor">
                            <path d="M256,128c0,70.7-57.3,128-128,128C57.3,256,0,198.7,0,128C0,57.3,57.3,0,128,0C198.7,0,256,57.3,256,128z" />
                            <g>
                                <path fill="#fff" d="M86.3,186.2H70.9V79.1h15.4v48.4V186.2z" />
                                <path fill="#fff" d="M108.9,79.1h41.6c39.6,0,57,28.3,57,53.6c0,27.5-21.5,53.6-56.8,53.6h-41.8V79.1z M124.3,172.4h24.5c34.9,0,42.9-26.5,42.9-39.7c0-21.5-13.7-39.7-43.7-39.7h-23.7V172.4z" />
                                <path fill="#fff" d="M88.7,56.8c0,5.5-4.5,10.1-10.1,10.1c-5.6,0-10.1-4.6-10.1-10.1c0-5.6,4.5-10.1,10.1-10.1C84.2,46.7,88.7,51.3,88.7,56.8z" />
                            </g>
                        </svg>
                    </a>
                </div>
            </div>

            <footer className="footer">
                <p>© 2024 Dengxj2004. Built with React & Framer Motion.</p>
            </footer>
        </section>
    );
};

export default ContactSection;
