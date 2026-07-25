import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import './Previews.css';

const AboutPreview = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return (
    <section className="section about-preview" ref={sectionRef}>
      <div className="container about-container">
        <div className="about-content reveal">
          <h4 className="text-gold section-subtitle">About Our Firm</h4>
          <h2 className="section-title">
            Excellence in <br />
            Financial Advisory
          </h2>
          <p className="section-description">
            With over two decades of industry leadership, Aura Advisory has established itself as a premier Chartered Accountant firm. We combine traditional financial wisdom with modern technological efficiency to deliver unparalleled results.
          </p>
          
          <ul className="about-list">
            <li><CheckCircle className="text-gold" size={20} /> Certified Expert Accountants</li>
            <li><CheckCircle className="text-gold" size={20} /> Proactive Tax Strategies</li>
            <li><CheckCircle className="text-gold" size={20} /> Global Compliance Solutions</li>
          </ul>
          
          <Link to="/about" className="btn-secondary mt-4">
            Learn More About Us <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
        
        <div className="about-visual reveal">
          <div className="glass-card experience-card">
            <h3 className="text-gold">25+</h3>
            <p>Years of Excellence</p>
          </div>
          <div className="about-image-wrapper">
             <div className="abstract-shape"></div>
             <div className="abstract-shape shape-2"></div>
             <div className="glass-panel image-overlay">
               <h3>"Trust built on transparency and unparalleled expertise."</h3>
               <p>- Senior Partner</p>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
