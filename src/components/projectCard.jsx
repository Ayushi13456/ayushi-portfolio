import {memo} from 'react'

const ProjectCard = ({
    project,
    name,
    description,
    technology,
    github,
    liveDemo,
    onProjectClick
}) => {

    return (
        <div className="project-card">

            <h3>{name}</h3>

            <p>{description}</p>

            <div className="technology-list">
                {technology.map((technology) => (
                    <span className="technology-badge" key={technology}>
                        {technology}
                    </span>
                ))}
            </div>

            <a href={github} target="_blank" rel="noopener noreferrer">View on GitHub</a>
            {liveDemo !== "#" && (
                <a href={liveDemo} target="_blank" rel="noopener noreferrer">
                 Live Demo
                </a>
            )}
            <button onClick={() => onProjectClick(project)}>
                View Details
            </button>

        </div>
    )
}

export default memo(ProjectCard)