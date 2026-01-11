import React, { useRef, useState } from 'react';
import './Contact.css';

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');

        // Simulate network delay
        setTimeout(() => {
            const formData = new FormData(form.current);
            const data = {
                name: formData.get('user_name'),
                email: formData.get('user_email'),
                workType: formData.get('work_type'),
                message: formData.get('message')
            };

            console.log('Form Submitted:', data);
            alert('Message sent successfully!');

            setStatus('success');
            e.target.reset();

            setTimeout(() => setStatus(''), 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">
                <h2 className="contact-subtitle">What's Next?</h2>
                <h2 className="contact-title">Get In Touch</h2>
                <p className="contact-text">
                    I'm currently looking for new opportunities. Fill out the form below to let me know what you need, and I'll get back to you!
                </p>

                <form className="contact-form" ref={form} onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="text"
                            name="user_name"
                            placeholder="Your Name"
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <input
                            type="email"
                            name="user_email"
                            placeholder="Your Email"
                            className="form-input"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <select
                            name="work_type"
                            className="form-input"
                            defaultValue="Web Development"
                        >
                            <option value="Web Development">Web Development</option>
                            <option value="UI/UX Design">UI/UX Design</option>
                            <option value="Mobile App">Mobile App</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <textarea
                            name="message"
                            placeholder="Tell me about your project..."
                            className="form-input"
                            rows="5"
                            required
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary big-btn" disabled={status === 'sending'}>
                        {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                    {status === 'success' && <p className="status-msg success">Message sent successfully!</p>}
                    {status === 'error' && <p className="status-msg error">Failed to send message. Please try again.</p>}
                </form>

                <footer className="footer">
                    <p className="footer-text">Designed & Built by Ansh Baheti</p>
                </footer>
            </div>
        </section>
    );
};

export default Contact;
