import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

interface ThemeToggleProps {
    onToggle: () => void;
    currentTheme: 'dark' | 'light';
}

const ThemeToggle = ({ onToggle, currentTheme }: ThemeToggleProps) => {
    return (
        <button
            className="floating-theme-toggle"
            onClick={onToggle}
            aria-label="Toggle theme"
        >
            {currentTheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
    );
};

export default ThemeToggle;
