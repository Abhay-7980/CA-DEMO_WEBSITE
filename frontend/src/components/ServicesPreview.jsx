import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calculator, Building, ArrowRight } from 'lucide-react';
import './Previews.css';

const ServicesPreview = () => {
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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current.querySelectorAll('.reveal');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const services = [
    {
      icon: <FileText size={32} className="text-gold" />,
      title: 'Income Tax Filing',
      desc: 'Comprehensive tax planning and seamless return filing for individuals and corporations.'
    },
    {
      icon: <Calculator size={32} className="text-gold" />,
      title: 'GST Services',
      desc: 'End-to-end GST registration, compliance, and advisory to keep your business running smoothly.'
    },
    {
      icon: <Building size={32} className="text-gold" />,
      title: 'Company Registration',
      desc: 'Hassle-free incorporation and ROC compliance for startups and established enterprises.'
    }
  ];

  return (
    <section className="section services-preview" ref={sectionRef}>
      <div className="container">
        <div className="text-center mb-12 reveal">
          <h4 className="text-gold section-subtitle">Premium Solutions</h4>
          <h2 className="section-title">Our Expertise</h2>
        </div>
        
        <div className="services-grid">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="glass-card service-card reveal" 
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
              <Link to="/services" className="service-link">
                Learn more <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12 reveal">
          <Link to="/services" className="btn-primary">View All Services</Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
