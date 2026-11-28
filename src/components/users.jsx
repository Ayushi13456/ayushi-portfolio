import { useEffect, useState } from 'react'

const Users = () => {

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {

    const fetchUsers = async () => {

        try {
            const response = await fetch(
                'https://jsonplaceholder.typicode.com/users'
            )

            if (!response.ok) {
                throw new Error('Failed to fetch users')
            }

            const data = await response.json()

            setUsers(data)
            setLoading(false)

        } catch (error) {

            setError(error.message)
            setLoading(false)

        }
    }

    fetchUsers()

}, [])

    if (loading) {
        return <p>Loading...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    return (
        <section>
            <h2>Users</h2>

            {users.map((user) => (
                <p key={user.id}>{user.name}</p>
            ))}
        </section>
    )
}

export default Users