import { useEffect, useRef, useState, useMemo } from 'react';
import informationData from '../assets/information.json';
import './Timeline.css';

interface TimelineItemProps {
    date: string;
    title: string;
    description: string;
    tags?: string[];
    index: number;
    dotRef: (el: HTMLDivElement | null) => void;
}

function TimelineItem({ date, title, description, tags, index, dotRef }: TimelineItemProps) {
    return (
        <div className="timeline-item">
            <div className="timeline-dot" ref={dotRef}>{index}</div>
            <div className="timeline-content">
                <div className="timeline-date">{date}</div>
                <h3>{title}</h3>
                <p>{description}</p>
                {tags && tags.length > 0 && (
                    <div className="timeline-tags">
                        {tags.map((tag, i) => (
                            <span key={i} className="tag">#{tag}</span>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

function Timeline() {
    // Sort by date descending (newest first) so scrolling down reveals past events
    const sortedData = useMemo(() => [...informationData.roadmap].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
    ), []);

    const [svgHeight, setSvgHeight] = useState(0);
    const [pathD, setPathD] = useState('');
    const timelineRef = useRef<HTMLDivElement>(null);
    const dotRefs = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const calculatePath = () => {
            if (!timelineRef.current) return;
            
            const timelineRect = timelineRef.current.getBoundingClientRect();
            const dots = dotRefs.current;
            
            if (dots.length === 0) return;

            let path = '';
            
            // Start from the first dot
            const firstDot = dots[0];
            if(!firstDot) return;
            
            const firstRect = firstDot.getBoundingClientRect();
            const startX = firstRect.left + firstRect.width / 2 - timelineRect.left;
            const startY = firstRect.top + firstRect.height / 2 - timelineRect.top;
            
            path += `M ${startX} ${startY}`;

            for (let i = 0; i < dots.length - 1; i++) {
                const current = dots[i];
                const next = dots[i+1];
                if(!current || !next) continue;

                const currentRect = current.getBoundingClientRect();
                const nextRect = next.getBoundingClientRect();

                const x1 = currentRect.left + currentRect.width / 2 - timelineRect.left;
                const y1 = currentRect.top + currentRect.height / 2 - timelineRect.top;
                const x2 = nextRect.left + nextRect.width / 2 - timelineRect.left;
                const y2 = nextRect.top + nextRect.height / 2 - timelineRect.top;

                // Bezier curve
                const distY = y2 - y1;
                // Control points for a smooth S-curve
                const cp1x = x1;
                const cp1y = y1 + distY * 0.5;
                const cp2x = x2;
                const cp2y = y2 - distY * 0.5;

                path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${x2} ${y2}`;
            }
            
            setPathD(path);
            setSvgHeight(timelineRect.height);
        };

        // Initial calculation
        // We need a small delay or useLayoutEffect to ensure DOM is ready/layout is stable
        // But useEffect fires after paint, so it should be okay.
        // However, sometimes fonts loading etc can shift things.
        calculatePath();
        
        // Recalculate on resize and when content might shift
        const resizeObserver = new ResizeObserver(calculatePath);
        if (timelineRef.current) {
            resizeObserver.observe(timelineRef.current);
        }
        
        window.addEventListener('resize', calculatePath);

        // Add a small timeout to recalculate after everything settles
        const timeoutId = setTimeout(calculatePath, 100);

        return () => {
            window.removeEventListener('resize', calculatePath);
            resizeObserver.disconnect();
            clearTimeout(timeoutId);
        };
    }, [sortedData]);

    return (
        <div className="timeline" ref={timelineRef}>
            <svg className="timeline-rope" height={svgHeight}>
                <path d={pathD} stroke="url(#ropeGradient)" strokeWidth="4" fill="none" strokeLinecap="round" />
                <defs>
                    <linearGradient id="ropeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#38bdf8" />
                        <stop offset="100%" stopColor="#818cf8" />
                    </linearGradient>
                </defs>
            </svg>
            {sortedData.map((item, index) => (
                <TimelineItem 
                    key={index}
                    index={index + 1}
                    date={item.date}
                    title={item.title}
                    description={item.description}
                    tags={item.tags}
                    dotRef={(el) => dotRefs.current[index] = el}
                />
            ))}
        </div>
    )
}

export default Timeline
