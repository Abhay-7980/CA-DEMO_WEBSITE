import React, { useEffect } from 'react';
import { Target, Award, Shield, Users } from 'lucide-react';
import './Pages.css';

const AnimatedCounter = ({ end, duration, label, suffix = '' }) => {
  const [count, setCount] = React.useState(0);
  const nodeRef = React.useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }
    
    return () => observer.disconnect();
  }, [end, duration]);
  
  return (
    <div className="counter-item" ref={nodeRef}>
      <h3 className="counter-value text-gold">{count}{suffix}</h3>
      <p className="counter-label">{label}</p>
    </div>
  );
};

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">About Aura Advisory</h1>
          <p className="page-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Building trust through transparency, expertise, and dedication.
          </p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-text glass-card">
              <h2 className="section-title">Our Story</h2>
              <p>
                Founded in 2000, Aura Advisory began with a simple mission: to provide world-class financial and tax advisory services that empower businesses to thrive. Today, we are proud to be an award-winning Chartered Accountant firm trusted by hundreds of corporations globally.
              </p>
              <br />
              <p>
                We believe that accounting is more than just numbers—it's about strategic foresight, mitigating risks, and identifying opportunities for growth. Our team of seasoned professionals brings decades of collective experience across various industries.
              </p>
            </div>
            
            <div className="stats-grid">
              <AnimatedCounter end={25} duration={2000} label="Years of Experience" suffix="+" />
              <AnimatedCounter end={500} duration={2000} label="Clients Served" suffix="+" />
              <AnimatedCounter end={1200} duration={2500} label="Businesses Registered" suffix="+" />
              <AnimatedCounter end={50} duration={2000} label="Tax Returns Filed" suffix="k+" />
            </div>
          </div>
        </div>
      </section>
      
      <section className="section bg-light-glow">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Choose Us</h2>
          </div>
          
          <div className="values-grid">
            <div className="glass-card value-card">
              <Shield className="text-gold mb-4" size={40} />
              <h3>Integrity & Trust</h3>
              <p>We hold ourselves to the highest ethical standards, ensuring your financial data is secure and compliant.</p>
            </div>
            <div className="glass-card value-card">
              <Award className="text-gold mb-4" size={40} />
              <h3>Excellence</h3>
              <p>Our commitment to continuous learning allows us to deliver state-of-the-art solutions tailored to your needs.</p>
            </div>
            <div className="glass-card value-card">
              <Target className="text-gold mb-4" size={40} />
              <h3>Proactive Strategy</h3>
              <p>We don't just report history; we help you shape your financial future with forward-thinking strategies.</p>
            </div>
            <div className="glass-card value-card">
              <Users className="text-gold mb-4" size={40} />
              <h3>Client-Centric</h3>
              <p>Your success is our success. We build long-term relationships based on mutual growth and understanding.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
