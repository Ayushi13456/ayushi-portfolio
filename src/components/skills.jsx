
const Skills = () => {

    const skillCategories = [
        {
            title: "HTML",
            subtitle: "Web Structure",
            level: "Intermediate",
            icon: "🌐"
        },
        {
            title: "CSS",
            subtitle: "Web Styling",
            level: "Beginner",
            icon: "🎨"
        },
        {
            title: "JavaScript",
            subtitle: "Programming",
            level: "Intermediate",
            icon: "⚡"
        },
        {
            title: "React",
            subtitle: "Frontend Development",
            level: "Beginner",
            icon: "⚛️"
        }
    ]

    return (
        <section id="skills" className="skills-section">

            <div className="section-heading">
                <p className="section-label">MY TECHNICAL EXPERTISE</p>
                <h2>My <span>Skills</span></h2>
                <p>Technologies I use and continue to improve.</p>
            </div>

            <div className="skills-grid">

                {skillCategories.map((skill) => (
                    <div className="skill-card" key={skill.title}>

                        <div className="skill-icon">
                            {skill.icon}
                        </div>

                        <h3>{skill.title}</h3>

                        <p className="skill-subtitle">
                            {skill.subtitle}
                        </p>

                        <div className="skill-level">
                            <span>Proficiency</span>
                            <span className="skill-level-value">
                                {skill.level}
                            </span>
                        </div>

                    </div>
                ))}

            </div>

        </section>
    )
}

export default Skills
