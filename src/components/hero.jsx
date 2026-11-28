
import { Download } from 'lucide-react'
import { Link } from 'react-router-dom'

const Hero = () => {
    return (
        <section className="hero">

            <div className="hero-content">

                <p className="hero-intro">
                    HELLO, I'M
                </p>

                <h1>
                    Ayushi Chauhan<span>.</span>
                </h1>

                <h2>
                    Frontend Developer & <span>Generative AI Enthusiast</span>
                </h2>

                <p className="hero-description">
                    I build responsive and user-friendly web applications
                    using modern frontend technologies. I'm passionate about
                    creating meaningful digital experiences and exploring
                    the possibilities of Generative AI.
                </p>

                <div className="hero-buttons">

                    <Link to="/projects" className="primary-btn">
                        View My Projects ↗
                    </Link>

                    <a
                        href={`${import.meta.env.BASE_URL}resume.pdf`}
                        download="Ayushi_Chauhan_Resume.pdf"
                        className="resume-btn"
                    >
                        <Download size={18} />
                        Download Resume
                    </a>

                    <Link to="/contact" className="secondary-btn">
                        Contact Me
                    </Link>

                </div>

                <div className="hero-links">

                    <Link to="/about">About Me</Link>

                    <a href="#skills">Skills</a>

                    <Link to="/projects">Projects</Link>

                </div>

            </div>

            <div className="hero-decoration">

                <div className="hero-circle"></div>

                <div className="hero-card">
                    <span>01</span>
                    <p>Creative Developer</p>
                    <p>Always Learning</p>
                </div>

            </div>

        </section>
    )
}

export default Hero
