import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { timelineData, TimelineEvent } from '../data/timelineData';
import '../styles/Timeline.css';

const TimelineSection = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    return (
        <section className="timeline-section">
            <h2 className="section-title">My Journey</h2>
            <div className="timeline-container">
                <div className="timeline-line"></div>
                {timelineData.map((item, index) => (
                    <TimelineItem
                        key={item.id}
                        item={item}
                        index={index}
                        isSelected={selectedId === item.id}
                        onClick={() => setSelectedId(selectedId === item.id ? null : item.id)}
                    />
                ))}
            </div>
        </section>
    );
};

const TimelineItem = ({ item, index, isSelected, onClick }: {
    item: TimelineEvent;
    index: number;
    isSelected: boolean;
    onClick: () => void;
}) => {
    return (
        <motion.div
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
        >
            <div className="timeline-content" onClick={onClick}>
                <div className="timeline-date">{item.date}</div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-description">{item.description}</p>

                <AnimatePresence>
                    {isSelected && (
                        <motion.div
                            className="timeline-details"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                        >
                            <img src={item.image} alt={item.title} className="timeline-image" />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
            <div className="timeline-dot"></div>
        </motion.div>
    );
};

export default TimelineSection;
