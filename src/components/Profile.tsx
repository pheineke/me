import './Profile.css'
import informationData from '../assets/information.json';

function Profile() {
    const { profile } = informationData;

    return (
        <div className="profile-container">
            <img src={profile.avatar_url} alt="Profile Picture" />

            <div className="profile-details">
                <h1>{profile.headline} <span>👋</span></h1>
                <h1>I'm {profile.name}</h1>
                <p>{profile.role}</p>
                <p>{profile.description}</p>
            </div>
        </div>
    )
}

export default Profile