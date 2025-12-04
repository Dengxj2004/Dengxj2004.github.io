import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import '../styles/Navigation.css';

interface NavigationProps {
    currentPage: 'home' | 'journey' | 'works' | 'life' | 'cv';
    onNavigate: (page: 'home' | 'journey' | 'works' | 'life' | 'cv') => void;
}

const Navigation = ({ currentPage, onNavigate }: NavigationProps) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { id: 'home' as const, label: 'Home' },
        { id: 'journey' as const, label: 'Journey' },
        { id: 'works' as const, label: 'Works' },
        { id: 'life' as const, label: 'Life' },
        { id: 'cv' as const, label: 'CV' },
    ];

    const handleNavigate = (page: typeof currentPage) => {
        onNavigate(page);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="navigation">
            <div className="nav-container">
                <div className="nav-brand" onClick={() => handleNavigate('home')}>
                    <span className="brand-name">Dengxj2004</span>
                </div>

                {/* Desktop Navigation */}
                <div className="nav-menu">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
                            onClick={() => handleNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Mobile Menu Toggle */}
                <button 
                    className="mobile-menu-toggle"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
                <div className="mobile-menu">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            className={`mobile-nav-item ${currentPage === item.id ? 'active' : ''}`}
                            onClick={() => handleNavigate(item.id)}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navigation;
