
import './App.css'
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import ThemeContext from './context/ThemeContext'
import Navbar from './components/navbar'

import Home from './pages/Home'
import AboutPage from './pages/AboutPage'
import ProjectsPage from './pages/ProjectPage'
import ContactPage from './pages/ContactPage'

function App() {

    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme')

        return savedTheme !== 'light'
    })

    useEffect(() => {
        localStorage.setItem(
            'theme',
            darkMode ? 'dark' : 'light'
        )
    }, [darkMode])

    return (
        <BrowserRouter>

            <ThemeContext.Provider value={{ darkMode, setDarkMode }}>

                <div className={darkMode ? 'dark' : 'light'}>

                    <Navbar />

                    <main>

                        <Routes>

                            <Route
                                path="/"
                                element={<Home />}
                            />

                            <Route
                                path="/about"
                                element={<AboutPage />}
                            />

                            <Route
                                path="/projects"
                                element={<ProjectsPage />}
                            />

                            <Route
                                path="/contact"
                                element={<ContactPage />}
                            />

                        </Routes>

                    </main>

                </div>

            </ThemeContext.Provider>

        </BrowserRouter>
    )
}

export default App
