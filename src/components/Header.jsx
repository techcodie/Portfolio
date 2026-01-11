import React, { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 50;
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [scrolled]);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container header-container">
                <div className="logo">
                    <a>AB</a>
                </div>
                <nav className="nav">
                    <ul className="nav-list">
                        <li className="nav-item"><a href="#hero" className="nav-link">Home</a></li>
                        <li className="nav-item"><a href="#about" className="nav-link">About</a></li>
                        <li className="nav-item"><a href="#projects" className="nav-link">Work</a></li>
                        <li className="nav-item"><a href="https://github.com/techcodie" target="_blank" rel="noopener noreferrer" className="nav-link">GitHub</a></li>
                        <li className="nav-item"><a href="#contact" className="nav-link btn-nav">Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
