import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { photoData } from '../data/photoData';
import '../styles/Photography.css';

const Photography = ({ onExplore }: { onExplore: () => void }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        // Auto-scroll every 3 seconds
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % photoData.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const handlePhotoClick = (index: number) => {
        setCurrentIndex(index);
    };

    return (
        <section className="photography-section-carousel">
            <div className="carousel-wrapper">
                <div className="carousel-header">
                    <h2 className="section-title">Life & Travels</h2>
                    <button onClick={onExplore} className="explore-photos-btn">
                        Explore More
                    </button>
                </div>

                <div className="carousel-container">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            className="carousel-main-image"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5 }}
                        >
                            <img
                                src={photoData[currentIndex].src}
                                alt={photoData[currentIndex].title}
                                onClick={() => handlePhotoClick(currentIndex)}
                            />
                            <div className="carousel-info">
                                <h3>{photoData[currentIndex].title}</h3>
                                <p>{photoData[currentIndex].location}</p>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    <div className="carousel-thumbnails">
                        {photoData.map((photo, index) => (
                            <div
                                key={photo.id}
                                className={`thumbnail ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => handlePhotoClick(index)}
                            >
                                <img src={photo.src} alt={photo.title} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Photography;
