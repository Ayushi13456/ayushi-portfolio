
const Profile = ( {name, designation, experience} ) => {
    return (

        <div>
            <h2>My name is {name}.
                I am a {designation}.
                I have {experience} years of experience.
            </h2>
        </div>
    )
}

export default Profile