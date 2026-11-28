
import ThemeToggle from './ThemeToggle'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    const navItems = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' }
    ]

    return (
        <header className="navbar">
            <div className="navbar-container">

                <NavLink to="/" className="navbar-logo">
                    Ayushi<span>.</span>
                </NavLink>

                <nav className="nav-links">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? 'nav-link active' : 'nav-link'
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="navbar-actions">

                    <ThemeToggle />

                    <a
                        href="mailto:your-email@example.com"
                        className="nav-contact"
                    >
                        Let's Talk ↗
                    </a>

                </div>

            </div>
        </header>
    )
}

export default Navbar
