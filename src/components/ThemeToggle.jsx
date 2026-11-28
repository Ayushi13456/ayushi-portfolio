
import { useContext } from 'react'
import ThemeContext from '../context/ThemeContext'
import { Sun, Moon } from 'lucide-react'

const ThemeToggle = () => {

    const { darkMode, setDarkMode } = useContext(ThemeContext)

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={() => setDarkMode(prev => !prev)}
            aria-label={
                darkMode
                    ? "Switch to light mode"
                    : "Switch to dark mode"
            }
            title={darkMode ? "Light mode" : "Dark mode"}
        >
            {darkMode ? (
                <Sun size={20} />
            ) : (
                <Moon size={20} />
            )}
        </button>
    )
}

export default ThemeToggle
