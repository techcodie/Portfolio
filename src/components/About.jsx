import React from 'react';
import './About.css';

const About = () => {
    const skills = ['JavaScript (ES6+)', 'React', 'Node.js', 'HTML5', 'CSS3', 'MySQL', 'MongoDB', 'DSA', 'UI/UX', 'Git & GitHub'];

    return (
        <section id="about" className="about-section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Hi, I’m Ansh, a Computer Science student and developer based in India. I enjoy building real-world, problem-driven web applications with a strong focus on clean logic, scalability, and user experience.
                        </p>
                        <p>
                            I’ve worked across the full stack, building applications involving REST APIs, authentication, databases, and interactive frontends. I have a huge interest in <strong>mathematics and solving puzzles</strong>, which drives me to write clean, optimized, and logical code.
                        </p>
                        <p>
                            Currently, I’m focused on growing as a full-stack engineer, with interests in system design, fintech-related projects, and AI-driven products.
                        </p>
                        <p>Here are a few technologies I've been working with recently:</p>
                        <ul className="skills-list">
                            {skills.map((skill, index) => (
                                <li key={index} className="skill-item">{skill}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="about-image">
                        <div className="img-wrapper">
                            <img src="https://images.pexels.com/photos/2220337/pexels-photo-2220337.jpeg" alt="Ansh Baheti" className="profile-img" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
