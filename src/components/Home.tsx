import './Home.css'

import RoadmapsHighlight from './RoadmapsHighlight.tsx'

import Profile from './Profile.tsx'
function Home() {
    return (
        <div id="homeContainer">
            <Profile />
            <RoadmapsHighlight />
        </div>
    )
}

export default Home