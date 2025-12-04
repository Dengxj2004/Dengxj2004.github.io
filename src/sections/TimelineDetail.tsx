import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { timelineData } from '../data/timelineData';
import ScrollProgress from '../components/ScrollProgress';
import '../styles/TimelineDetail.css';

const TimelineDetail = ({ onBack }: { onBack: () => void }) => {
    return (
        <section className="timeline-detail-section">
            <ScrollProgress />
            <div className="detail-header">
                <button onClick={onBack} className="back-btn">
                    <ArrowLeft size={24} /> Back
                </button>
                <h2>My Journey</h2>
            </div>

            <div className="timeline-detail-container">
                {timelineData.map((item, index) => (
                    <motion.div
                        key={item.id}
                        className={`timeline-detail-item ${index % 2 === 0 ? 'left' : 'right'}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="timeline-detail-content">
                            <div className="timeline-detail-date">{item.date}</div>
                            <h3 className="timeline-detail-title">{item.title}</h3>
                            <p className="timeline-detail-description">{item.description}</p>
                            {item.image && (
                                <div className="timeline-detail-image-wrapper">
                                    <img src={item.image} alt={item.title} className="timeline-detail-image" />
                                </div>
                            )}
                        </div>
                        <div className="timeline-detail-dot"></div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default TimelineDetail;
