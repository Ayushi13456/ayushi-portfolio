import { Link } from 'react-router-dom'

const About = () => {
    return (
        <section className="about-section" id="about">

            <div className="section-heading">
                <p className="section-label">GET TO KNOW ME</p>
                <h2>About <span>Me</span></h2>
                <p>A little about my background and what I love building.</p>
            </div>

            <div className="about-container">

                <div className="about-content">
                    <h3>
                        Turning ideas into
                        <span> digital experiences.</span>
                    </h3>

                    <p>
                        I'm a Computer Science graduate and aspiring
                        Frontend Developer with a strong interest in
                        building responsive, accessible and user-friendly
                        web applications.
                    </p>

                    <p>
                        I enjoy working with React and JavaScript, learning
                        modern frontend technologies, and exploring how
                        Generative AI can be used to create useful
                        applications.
                    </p>

                    <p>
                        I believe in continuous learning, solving problems
                        and improving my skills by building real projects.
                    </p>

                    <Link to="/projects" className="about-button">
                        Explore My Projects ↗
                    </Link>
                </div>

                <div className="about-highlights">

                    <div className="about-card">
                        <div className="about-card-icon">⌘</div>
                        <h3>Frontend Development</h3>
                        <p>
                            Building responsive interfaces using React,
                            JavaScript, HTML and CSS.
                        </p>
                    </div>

                    <div className="about-card">
                        <div className="about-card-icon">✦</div>
                        <h3>Generative AI</h3>
                        <p>
                            Exploring language models, AI applications
                            and machine learning projects.
                        </p>
                    </div>

                    <div className="about-card">
                        <div className="about-card-icon">↗</div>
                        <h3>Continuous Learning</h3>
                        <p>
                            Improving my technical skills through
                            hands-on projects and problem solving.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    )
}

export default About
