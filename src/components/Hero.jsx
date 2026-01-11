import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content">
                    <span className="hero-greeting">Hello, I am</span>
                    <h1 className="hero-name">Ansh Baheti</h1>
                    <h2 className="hero-role">Software Engineer & Designer</h2>
                    <p className="hero-description">
                        I build accessible, pixel-perfect, and performant web experiences that look as good as they feel.
                    </p>
                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">View My Work</a>
                        <a href="#contact" className="btn btn-outline">Contact Me</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
