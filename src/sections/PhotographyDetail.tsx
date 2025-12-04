import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Calendar } from 'lucide-react';
import { photoData } from '../data/photoData';
import ScrollProgress from '../components/ScrollProgress';
import '../styles/PhotographyDetail.css';

const PhotographyDetail = ({ onBack }: { onBack: () => void }) => {
    return (
        <section className="photography-detail-section">
            <ScrollProgress />
            <div className="detail-header">
                <button onClick={onBack} className="back-btn">
                    <ArrowLeft size={24} /> Back
                </button>
                <h2>Life Gallery</h2>
            </div>

            <div className="gallery-grid">
                {photoData.map((photo, index) => (
                    <motion.div
                        key={photo.id}
                        className="gallery-item"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        viewport={{ once: true }}
                    >
                        <div className="image-wrapper">
                            <img src={photo.src} alt={photo.title} loading="lazy" />
                        </div>
                        <div className="photo-info">
                            <h3>{photo.title}</h3>
                            <div className="meta-row">
                                <span className="meta-item"><MapPin size={14} /> {photo.location}</span>
                                <span className="meta-item"><Calendar size={14} /> {photo.date}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default PhotographyDetail;
