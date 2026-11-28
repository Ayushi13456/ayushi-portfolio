
import { getGithubRepositories } from '../services/githubApi'
import { useEffect, useState, useMemo } from 'react'
import {
    Code2,
    Search,
    FolderGit2,
    ArrowUpRight,
    Star,
    GitFork
} from 'lucide-react'

const featuredRepositories = [
    "mini-gpt-from-scratch",
    "weapon-detector",
    "Dynamic-quiz"
]

const languageColors = {
    JavaScript: "#f7df1e",
    Python: "#3776ab",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Java: "#b07219"
}

const GithubProjects = () => {

    const [repositories, setRepositories] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [search, setSearch] = useState('')

    useEffect(() => {
        const fetchRepositories = async () => {
            try {
                setLoading(true)
                setError('')

                const data = await getGithubRepositories(
                    import.meta.env.VITE_GITHUB_USERNAME
                )

                setRepositories(data)

            } catch (error) {
                console.error(error)
                setError(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchRepositories()
    }, [])

    const filteredRepositories = useMemo(() => {
        return repositories
            .filter((repository) =>
                featuredRepositories.includes(repository.name)
            )
            .filter((repository) =>
                repository.name
                    .toLowerCase()
                    .includes(search.toLowerCase())
            )
    }, [repositories, search])

    return (
        <section className="github-section" id="github">

            <div className="section-heading">

                <p className="section-label">
                    EXPLORE MY CODE
                </p>

                <h2>
                    GitHub <span>Repositories</span>
                </h2>

                <p>
                    Explore my projects and source code.
                </p>

            </div>

            <div className="github-search">

                <Search size={20} />

                <input
                    type="text"
                    aria-label="Search repositories"
                    placeholder="Search repositories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

            </div>

            {loading && (
                <p className="github-status">
                    Loading GitHub repositories...
                </p>
            )}

            {error && (
                <p className="github-status github-error">
                    {error}
                </p>
            )}

            {!loading && !error && (
                <>
                    <p className="repository-count">
                        {filteredRepositories.length} repositories found
                    </p>

                    <div className="github-grid">

                        {filteredRepositories.map((repository) => (

                            <article
                                className="github-card"
                                key={repository.id}
                            >

                                <div className="github-card-header">
                                    <FolderGit2 size={28} />
                                    <Code2 size={20} />
                                </div>

                                <h3>{repository.name}</h3>

                                <p className="github-description">
                                    {repository.description ||
                                        "No description available"}
                                </p>

                                <div className="github-meta">

                                    <span className="github-language">
                                        <span
                                            className="language-dot"
                                            style={{
                                                backgroundColor:
                                                    languageColors[repository.language]
                                                    || "#a1a1aa"
                                            }}
                                        />

                                        {repository.language || "Not specified"}
                                    </span>

                                    <span>
                                        <Star size={14} />
                                        {repository.stargazers_count}
                                    </span>

                                    <span>
                                        <GitFork size={14} />
                                        {repository.forks_count}
                                    </span>

                                </div>

                                <a
                                    className="github-link"
                                    href={repository.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    View Repository
                                    <ArrowUpRight size={16} />
                                </a>

                            </article>
                        ))}

                    </div>

                    {filteredRepositories.length === 0 && (
                        <p className="github-status">
                            No repositories found.
                        </p>
                    )}
                </>
            )}

        </section>
    )
}

export default GithubProjects
