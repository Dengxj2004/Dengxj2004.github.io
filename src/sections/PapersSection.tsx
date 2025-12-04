import { useRef, useEffect, useState } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { papersGraphData } from '../data/papersData';
import '../styles/Papers.css';

const PapersSection = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 });

    useEffect(() => {
        const updateDimensions = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.clientWidth,
                    height: containerRef.current.clientHeight
                });
            }
        };

        window.addEventListener('resize', updateDimensions);
        updateDimensions();

        return () => window.removeEventListener('resize', updateDimensions);
    }, []);

    return (
        <section className="papers-section">
            <h2 className="section-title">Research Knowledge Graph</h2>
            <div className="graph-container" ref={containerRef}>
                <ForceGraph2D
                    width={dimensions.width}
                    height={dimensions.height}
                    graphData={papersGraphData}
                    nodeLabel="name"
                    nodeRelSize={6}
                    linkColor={() => {
                        const theme = document.documentElement.getAttribute('data-theme');
                        // Use solid white in dark mode, semi-transparent dark in light mode
                        return theme === 'light' ? 'rgba(26, 26, 26, 0.3)' : 'rgba(255, 255, 255, 0.8)';
                    }}
                    backgroundColor="#00000000"
                    nodeCanvasObject={(node: any, ctx, globalScale) => {
                        if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return;

                        const label = node.name;
                        const fontSize = 12 / globalScale;
                        const isPaper = node.group === 'paper';
                        const size = isPaper ? 6 : 4;
                        const color = isPaper ? '#4a90e2' : '#e24a4a';

                        // Get text color from CSS variable
                        const textColor = getComputedStyle(document.documentElement)
                            .getPropertyValue('--text-primary').trim() || '#fff';

                        // Draw Glow
                        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 3);
                        gradient.addColorStop(0, color);
                        gradient.addColorStop(0.4, 'rgba(0,0,0,0)');
                        ctx.fillStyle = gradient;
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, size * 3, 0, 2 * Math.PI, false);
                        ctx.fill();

                        // Draw Core
                        ctx.fillStyle = '#fff';
                        ctx.beginPath();
                        ctx.arc(node.x, node.y, size * 0.5, 0, 2 * Math.PI, false);
                        ctx.fill();

                        // Draw Label with theme-aware color
                        ctx.font = `${fontSize}px Sans-Serif`;
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = textColor;
                        ctx.fillText(label, node.x, node.y + size + 2);
                    }}
                    linkWidth={1}
                    d3VelocityDecay={0.1}
                    d3AlphaDecay={0.02}
                />
            </div>
        </section>
    );
};

export default PapersSection;
