import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import './Previews.css';

const PricingPreview = () => {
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

  const plans = [
    {
      name: 'Basic',
      price: 'Starting at $199',
      desc: 'Essential compliance for individuals and freelancers.',
      features: ['Income Tax Return Filing', 'Basic Consultation', 'Email Support'],
      highlighted: false
    },
    {
      name: 'Professional',
      price: 'Starting at $499',
      desc: 'Comprehensive solutions for growing businesses.',
      features: ['GST Registration & Filing', 'Bookkeeping Services', 'Priority Support', 'Quarterly Review'],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom Pricing',
      desc: 'Full-scale financial management for corporations.',
      features: ['Audit & Assurance', 'Corporate Compliance', 'Dedicated Advisor', 'Strategic Planning'],
      highlighted: false
    }
  ];

  return (
    <section className="section pricing-preview" ref={sectionRef}>
      <div className="container">
        <div className="text-center mb-12 reveal">
          <h4 className="text-gold section-subtitle">Transparent Value</h4>
          <h2 className="section-title">Pricing Packages</h2>
        </div>
        
        <div className="pricing-grid">
          {plans.map((plan, idx) => (
            <div 
              key={idx} 
              className={`glass-card pricing-card reveal ${plan.highlighted ? 'highlighted' : ''}`}
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              {plan.highlighted && <div className="popular-badge">Recommended</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">{plan.price}</div>
              <p className="plan-desc">{plan.desc}</p>
              
              <ul className="plan-features">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx}><Check size={18} className="text-gold" /> {feature}</li>
                ))}
              </ul>
              
              <Link 
                to="/pricing" 
                className={plan.highlighted ? "btn-primary w-full" : "btn-secondary w-full"}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingPreview;
