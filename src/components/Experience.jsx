
const Experience = () => {
    const experiences = [
        {
            company: "Wipro",
            role: "Associate Engineer",
            duration: "July 2025 - Present",
            type: "Full-time",
            description: "Working in the IT industry with experience in frontend development and software engineering.",
            responsibilities: [
                "Worked on React-based user interface components.",
                "Contributed to UI enhancements and bug fixes.",
                "Worked with existing application codebases.",
                "Developed practical software development and debugging skills."
            ],
            technologies: [
                "React",
                "JavaScript",
                "HTML",
                "CSS"
            ]
        }
    ]

    return (
        <section className="experience-section" id="experience">

            <div className="section-heading">
                <p className="section-label">MY PROFESSIONAL JOURNEY</p>
                <h2>Work <span>Experience</span></h2>
                <p>My journey in the software development industry.</p>
            </div>

            <div className="experience-timeline">

                {experiences.map((experience) => (
                    <div
                        className="experience-item"
                        key={experience.company}
                    >

                        <div className="timeline-dot"></div>

                        <div className="experience-card">

                            <div className="experience-header">
                                <div>
                                    <h3>{experience.role}</h3>
                                    <h4>{experience.company}</h4>
                                </div>

                                <span className="experience-duration">
                                    {experience.duration}
                                </span>
                            </div>

                            <span className="experience-type">
                                {experience.type}
                            </span>

                            <p className="experience-description">
                                {experience.description}
                            </p>

                            <ul className="experience-responsibilities">
                                {experience.responsibilities.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>

                            <div className="experience-technologies">
                                {experience.technologies.map((tech) => (
                                    <span key={tech}>{tech}</span>
                                ))}
                            </div>

                        </div>
                    </div>
                ))}

            </div>

        </section>
    )
}

export default Experience
