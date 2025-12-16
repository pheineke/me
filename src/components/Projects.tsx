import { useEffect, useState } from 'react';
import './Projects.css';

interface Repo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
    stargazers_count: number;
    updated_at: string;
    pushed_at: string;
}

function Projects() {
    const [repos, setRepos] = useState<Repo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch('https://api.github.com/users/pheineke/repos')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to fetch projects');
                }
                return response.json();
            })
            .then(data => {
                // Sort by pushed_at desc (activity) and take top 10
                const sorted = data.sort((a: Repo, b: Repo) => 
                    new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
                ).slice(0, 10);
                setRepos(sorted);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="projects-loading">Loading projects...</div>;
    if (error) return <div className="projects-error">Error: {error}</div>;

    return (
        <div id="projectsContainer">
            <h2>My Projects</h2>
            <div className="projects-grid">
                {repos.map(repo => (
                    <a key={repo.id} href={repo.html_url} target="_blank" rel="noopener noreferrer" className="project-card">
                        <div className="project-header">
                            <h3>{repo.name}</h3>
                            {repo.language && <span className="language-tag">{repo.language}</span>}
                        </div>
                        <p>{repo.description || "No description available."}</p>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default Projects;
