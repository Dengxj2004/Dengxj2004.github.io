import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { worksData } from '../data/worksData';
import ScrollProgress from '../components/ScrollProgress';
import '../styles/WorksDetail.css';

const WorksDetail = ({ onBack }: { onBack: () => void }) => {
    return (
        <section className="works-detail-section">
            <ScrollProgress />
            <div className="detail-header">
                <button onClick={onBack} className="back-btn">
                    <ArrowLeft size={24} /> Back
                </button>
                <h2>All Publications</h2>
            </div>

            <div className="papers-list">
                {worksData.map((paper, index) => (
                    <motion.div
                        key={paper.id}
                        className="paper-item"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        viewport={{ once: true }}
                    >
                        <span className="paper-year">{paper.year}</span>
                        <div className="paper-content">
                            <p className="paper-citation">{paper.citation}</p>
                            <div className="paper-tags">
                                {paper.tags.map(tag => (
                                    <span key={tag} className="mini-tag">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default WorksDetail;
