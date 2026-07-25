import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, X } from 'lucide-react';
import './Pages.css';

const Pricing = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const plans = [
    {
      name: 'Starter',
      price: '$199',
      period: '/month',
      desc: 'Essential financial compliance for individuals and early-stage startups.',
      features: [
        { name: 'Income Tax Return Filing', included: true },
        { name: 'Basic Bookkeeping', included: true },
        { name: 'Email Support', included: true },
        { name: 'Quarterly Review', included: false },
        { name: 'GST Returns', included: false },
        { name: 'Dedicated Advisor', included: false }
      ],
      highlighted: false
    },
    {
      name: 'Business',
      price: '$499',
      period: '/month',
      desc: 'Comprehensive solutions for growing businesses and established SMEs.',
      features: [
        { name: 'Income Tax Return Filing', included: true },
        { name: 'Advanced Bookkeeping', included: true },
        { name: 'Priority Support', included: true },
        { name: 'Quarterly Review', included: true },
        { name: 'GST Returns (Monthly)', included: true },
        { name: 'Dedicated Advisor', included: false }
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: '',
      desc: 'Full-scale financial management and audit for large corporations.',
      features: [
        { name: 'Income Tax Return Filing', included: true },
        { name: 'Full Financial Management', included: true },
        { name: '24/7 VIP Support', included: true },
        { name: 'Monthly Strategy Review', included: true },
        { name: 'GST & Corporate Compliance', included: true },
        { name: 'Dedicated Advisor & Auditor', included: true }
      ],
      highlighted: false
    }
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">Transparent Pricing</h1>
          <p className="page-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Invest in your financial future with our value-driven advisory packages.
          </p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="pricing-page-grid">
            {plans.map((plan, idx) => (
              <div 
                key={idx} 
                className={`glass-card pricing-card animate-fade-in-up ${plan.highlighted ? 'highlighted' : ''}`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {plan.highlighted && <div className="popular-badge">Recommended</div>}
                
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  {plan.price}<span style={{ fontSize: '1rem', color: 'var(--light-gray)' }}>{plan.period}</span>
                </div>
                <p className="plan-desc">{plan.desc}</p>
                
                <ul className="plan-features">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} style={{ opacity: feature.included ? 1 : 0.5 }}>
                      {feature.included ? (
                        <Check size={18} className="text-gold shrink-0" />
                      ) : (
                        <X size={18} className="shrink-0" />
                      )}
                      <span>{feature.name}</span>
                    </li>
                  ))}
                </ul>
                
                <Link 
                  to="/contact" 
                  className={plan.highlighted ? "btn-primary w-full mt-auto" : "btn-secondary w-full mt-auto"}
                >
                  Choose {plan.name}
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-light-gray mb-6">Need a custom solution for your specific requirements?</p>
            <Link to="/contact" className="btn-secondary">Request Custom Quote</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
