import useTimer from '../hooks/useTimer'

const Timer = () => {
    const seconds = useTimer()

    return (
        <section>
            <h2>Timer</h2>
            <p>{seconds} seconds</p>
        </section>
    )
}

export default Timer