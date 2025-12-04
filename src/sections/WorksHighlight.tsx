import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { worksData } from '../data/worksData';
import '../styles/WorksHighlight.css';

const WorksHighlight = ({ onExplore }: { onExplore: () => void }) => {
    const highlights = worksData.filter(p => p.isHighlight);

    return (
        <section className="works-highlight-section">
            <h2 className="section-title">Selected Works</h2>
            <div className="cards-container">
                {highlights.map((paper, index) => (
                    <TiltCard key={paper.id} paper={paper} index={index} />
                ))}
            </div>
            <motion.button
                className="explore-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={onExplore}
            >
                Explore All Works
            </motion.button>
        </section>
    );
};

const TiltCard = ({ paper, index }: { paper: any, index: number }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXFromCenter = e.clientX - rect.left - width / 2;
        const mouseYFromCenter = e.clientY - rect.top - height / 2;
        x.set(mouseXFromCenter / width);
        y.set(mouseYFromCenter / height);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            className="tilt-card"
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
        >
            <div className="card-content" style={{ transform: "translateZ(20px)" }}>
                <img src={paper.image} alt={paper.title} className="card-image" />
                <h3 className="card-title">{paper.title}</h3>
                <p className="card-abstract">{paper.abstract}</p>
                <div className="card-tags">
                    {paper.tags.map((tag: string) => (
                        <span key={tag} className="tag">{tag}</span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

export default WorksHighlight;
