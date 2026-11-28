
import { useState } from 'react'

const Contact = () => {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [message, setMessage] = useState('')

    const contactEmail = "ayushi13456@gmail.com"

    const handleSubmit = (e) => {
        e.preventDefault()

        const subject = encodeURIComponent(
            `Portfolio enquiry from ${name}`
        )

        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\n${message}`
        )

        window.location.href =
            `mailto:${contactEmail}?subject=${subject}&body=${body}`
    }

    return (
        <section className="contact-section" id="contact">

            <div className="section-heading">
                <p className="section-label">GET IN TOUCH</p>

                <h2>Let's <span>Connect</span></h2>

                <p>
                    Have an opportunity or an interesting idea?
                    Let's talk.
                </p>
            </div>

            <div className="contact-container">

                <div className="contact-info">

                    <h3>Let's work together.</h3>

                    <p className="contact-description">
                        I'm open to new opportunities,
                        collaborations and meaningful
                        conversations about technology.
                    </p>

                    <a
                        href={`mailto:${contactEmail}`}
                        className="contact-card"
                    >
                        <div className="contact-icon">✉</div>

                        <div>
                            <h4>Email</h4>
                            <p>{contactEmail}</p>
                        </div>
                    </a>

                    <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card"
                    >
                        <div className="contact-icon">in</div>

                        <div>
                            <h4>LinkedIn</h4>
                            <p>Connect professionally</p>
                        </div>
                    </a>

                    <a
                        href="https://github.com/Ayushi13456"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card"
                    >
                        <div className="contact-icon">&lt;/&gt;</div>

                        <div>
                            <h4>GitHub</h4>
                            <p>Explore my repositories</p>
                        </div>
                    </a>

                    <div className="contact-card">

                        <div className="contact-icon">◎</div>

                        <div>
                            <h4>Location</h4>
                            <p>India</p>
                        </div>

                    </div>

                </div>

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >

                    <h3>Send a message</h3>

                    <div className="form-group">

                        <label htmlFor="name">Your Name</label>

                        <input
                            id="name"
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="email">Email Address</label>

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                    </div>

                    <div className="form-group">

                        <label htmlFor="message">Message</label>

                        <textarea
                            id="message"
                            rows={5}
                            placeholder="Write your message..."
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                        />

                    </div>

                    <button
                        type="submit"
                        className="contact-submit"
                    >
                        Send Message ↗
                    </button>

                    <p className="contact-form-note">
                        Opens your email application.
                    </p>

                </form>

            </div>

        </section>
    )
}

export default Contact
