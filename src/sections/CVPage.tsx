import { useEffect, useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import ScrollProgress from '../components/ScrollProgress';
import '../styles/CVPage.css';

const CVPage = ({ onBack }: { onBack: () => void }) => {
    const [cvContent, setCvContent] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Fetch the CV markdown file
        fetch('/cv.md')
            .then(response => response.text())
            .then(text => {
                setCvContent(text);
                setIsLoading(false);
            })
            .catch(error => {
                console.error('Error loading CV:', error);
                setIsLoading(false);
            });
    }, []);

    return (
        <section className="cv-section">
            <ScrollProgress />
            <div className="cv-header">
                <button onClick={onBack} className="back-btn">
                    <ArrowLeft size={24} /> Back
                </button>
                <div className="cv-actions">
                    <button onClick={() => window.print()} className="print-btn">
                        <Download size={20} /> Print / Download
                    </button>
                </div>
            </div>

            <div className="cv-container">
                {isLoading ? (
                    <div className="cv-loading">
                        <div className="loading-spinner"></div>
                        <p>Loading CV...</p>
                    </div>
                ) : (
                    <div className="cv-content">
                        <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                                // Custom component for headings with anchors
                                h1: ({ children }) => (
                                    <h1 className="cv-h1">{children}</h1>
                                ),
                                h2: ({ children }) => (
                                    <h2 className="cv-h2">{children}</h2>
                                ),
                                h3: ({ children }) => (
                                    <h3 className="cv-h3">{children}</h3>
                                ),
                                // Custom component for paragraphs
                                p: ({ children }) => (
                                    <p className="cv-paragraph">{children}</p>
                                ),
                                // Custom component for lists
                                ul: ({ children }) => (
                                    <ul className="cv-list">{children}</ul>
                                ),
                                ol: ({ children }) => (
                                    <ol className="cv-ordered-list">{children}</ol>
                                ),
                                li: ({ children }) => (
                                    <li className="cv-list-item">{children}</li>
                                ),
                                // Custom component for links
                                a: ({ href, children }) => (
                                    <a href={href} className="cv-link" target="_blank" rel="noopener noreferrer">
                                        {children}
                                    </a>
                                ),
                                // Custom component for strong/bold text
                                strong: ({ children }) => (
                                    <strong className="cv-strong">{children}</strong>
                                ),
                                // Custom component for emphasis/italic
                                em: ({ children }) => (
                                    <em className="cv-emphasis">{children}</em>
                                ),
                                // Custom component for horizontal rules
                                hr: () => <hr className="cv-divider" />,
                                // Custom component for blockquotes
                                blockquote: ({ children }) => (
                                    <blockquote className="cv-blockquote">{children}</blockquote>
                                ),
                                // Custom component for code blocks
                                code: ({ className, children }) => {
                                    const isInline = !className;
                                    return isInline ? (
                                        <code className="cv-inline-code">{children}</code>
                                    ) : (
                                        <code className="cv-code-block">{children}</code>
                                    );
                                },
                                // Custom component for tables (GFM support)
                                table: ({ children }) => (
                                    <div className="cv-table-wrapper">
                                        <table className="cv-table">{children}</table>
                                    </div>
                                ),
                                thead: ({ children }) => (
                                    <thead className="cv-table-head">{children}</thead>
                                ),
                                tbody: ({ children }) => (
                                    <tbody className="cv-table-body">{children}</tbody>
                                ),
                                tr: ({ children }) => (
                                    <tr className="cv-table-row">{children}</tr>
                                ),
                                th: ({ children }) => (
                                    <th className="cv-table-header">{children}</th>
                                ),
                                td: ({ children }) => (
                                    <td className="cv-table-cell">{children}</td>
                                ),
                            }}
                        >
                            {cvContent}
                        </ReactMarkdown>
                    </div>
                )}
            </div>
        </section>
    );
};

export default CVPage;
