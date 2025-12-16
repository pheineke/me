import './Profile.css'

function Profile() {
    return (
        <div className="profile-container">
            <img src="https://plus.unsplash.com/premium_photo-1689551670902-19b441a6afde?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Profile Picture" />

            <div className="profile-details">
                <h1>Hi <span>👋</span></h1>
                <h1>I'm John Doe</h1>
                <p>Software Engineer at Tech Company</p>
                <p>Passionate about turning digital concepts into reality using modern tech, minimalist design, and clean code.</p>
            </div>
        </div>
    )
}

export default Profile