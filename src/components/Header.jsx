import { Link, useLocation } from 'react-router-dom';
import { Menu, BookOpen, X, Search } from 'lucide-react'; // Added Search
import { useState } from 'react';
import SearchOverlay from './SearchOverlay'; // Import SearchOverlay

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false); // State for search
    const location = useLocation();

    const navItems = [
        { path: '/', label: 'Home' },
        { path: '/poems', label: 'Poetry (काव्य-संग्रह)' },
        { path: '/articles', label: 'Articles (आठवणींचा ठेवा)' },
        { path: '/reviews', label: 'Reviews (परीक्षणे)' },
        { path: '/about', label: 'About Me' },
    ];

    const isActive = (path) => {
        if (path === '/' && location.pathname !== '/') return false;
        return location.pathname.startsWith(path);
    };

    return (
        <header className="site-header">
            <div className="container header-inner">
                <div className="header-brand">
                    <Link to="/" className="site-logo">
                        <BookOpen size={32} className="logo-icon" />
                        <div className="logo-text">
                            <span className="logo-title">प्राजक्तप्रभा</span>
                        </div>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="desktop-nav">
                    <ul>
                        {navItems.map((item) => (
                            <li key={item.path}>
                                <Link
                                    to={item.path}
                                    className={`header-nav-link ${isActive(item.path) ? 'active' : ''}`}
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    {/* Search Button */}
                    <button
                        className="search-toggle-btn"
                        onClick={() => setIsSearchOpen(true)}
                        aria-label="Open search"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-main)' }}
                    >
                        <Search size={24} />
                    </button>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="menu-toggle md:hidden"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Search Overlay */}
                <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

                {/* Mobile Navigation Dropdown */}
                {isMenuOpen && (
                    <nav className="mobile-nav">
                        <ul>
                            {navItems.map((item) => (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </div>
        </header>
    );
}
