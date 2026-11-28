
import {
    BrainCircuit,
    ScanEye,
    ClipboardList,
    Code2,
    ArrowUpRight
} from 'lucide-react'

const Projects = () => {

    const projects = [
        {
            id: 1,
            title: "Mini GPT",
            category: "Generative AI",
            description:
                "A GPT-style language model built from scratch using PyTorch to explore tokenization, attention mechanisms and text generation.",
            technologies: [
                "Python",
                "PyTorch",
                "Transformers",
                "LLM"
            ],
            icon: BrainCircuit,
            github:
                "https://github.com/Ayushi13456/mini-gpt-from-scratch"
        },
        {
            id: 2,
            title: "Weapon Detection",
            category: "Computer Vision",
            description:
                "An object detection project using a fine-tuned YOLOv8 model to explore automated weapon detection in visual data.",
            technologies: [
                "Python",
                "YOLOv8",
                "PyTorch"
            ],
            icon: ScanEye,
            github:
                "https://github.com/Ayushi13456/weapon-detector"
        },
        {
            id: 3,
            title: "Dynamic Quiz",
            category: "Frontend Development",
            description:
                "An interactive quiz application built using React and JavaScript to practice component-based development and dynamic user interfaces.",
            technologies: [
                "React",
                "JavaScript",
                "HTML",
                "CSS"
            ],
            icon: ClipboardList,
            github: ""
        }
    ]

    return (
        <section className="featured-projects" id="projects">

            <div className="section-heading">
                <p className="section-label">MY RECENT WORK</p>

                <h2>
                    Featured <span>Projects</span>
                </h2>

                <p>
                    A collection of projects I've built while
                    exploring technology.
                </p>
            </div>

            <div className="featured-projects-grid">

                {projects.map((project) => {

                    const ProjectIcon = project.icon

                    return (
                        <article
                            className="featured-project-card"
                            key={project.id}
                        >

                            <div className="project-banner">
                                <ProjectIcon size={60} strokeWidth={1.5} />
                            </div>

                            <div className="featured-project-content">

                                <p className="project-category">
                                    {project.category}
                                </p>

                                <h3>{project.title}</h3>

                                <p className="project-description">
                                    {project.description}
                                </p>

                                <div className="project-tech-list">
                                    {project.technologies.map((tech) => (
                                        <span key={tech}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-actions">

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <Code2 size={17} />
                                            Source Code
                                            <ArrowUpRight size={14} />
                                        </a>
                                    )}

                                </div>

                            </div>

                        </article>
                    )
                })}

            </div>

        </section>
    )
}

export default Projects
