import informationData from '../assets/information.json';
import './RoadmapsHighlight.css';

interface MilestoneProps {
    title: string;
    description: string;
    date: string;
}

function Milestone({ title, description, date }: MilestoneProps) {
    return (
        <div className="milestoneContainer">
            <h3>{title}</h3>
            <p>{description}</p>
            <span>{date}</span>
        </div>
    )
}

function RoadmapsHighlight() {
    return (
        <div id="roadmapsHighlightContainer">
            <h2>Updates</h2>
            <div>
                {informationData.roadmap
                    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                    .slice(0, 1)
                    .map((item, index) => (
                    <Milestone 
                        key={index}
                        title={item.title}
                        description={item.description}
                        date={item.date}
                    />
                ))}
            </div>
        </div>
    )
}

export default RoadmapsHighlight