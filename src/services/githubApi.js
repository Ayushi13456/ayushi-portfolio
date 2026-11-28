export const getGithubRepositories = async (username) => {
    const response = await fetch(
        `https://api.github.com/users/${username}/repos`
    )

    if (!response.ok) {
        throw new Error(
            `GitHub request failed with status: ${response.status}`
        )
    }

    return await response.json()
}
