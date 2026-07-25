import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Calculator, Building, Scale, LineChart, Briefcase, Check } from 'lucide-react';
import './Pages.css';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: <FileText size={40} className="text-gold" />,
      title: 'Income Tax Return Filing',
      desc: 'Expert preparation and filing of income tax returns for individuals, HUFs, and corporate entities ensuring maximum legal deductions.',
      price: 'Starting from $199',
      benefits: ['Tax Planning Strategies', 'Notice Handling', 'E-Filing Compliance']
    },
    {
      icon: <Calculator size={40} className="text-gold" />,
      title: 'GST Registration & Filing',
      desc: 'Complete Goods and Services Tax compliance including registration, monthly/quarterly return filing, and audit representation.',
      price: 'Starting from $149/mo',
      benefits: ['Input Tax Credit Reconciliation', 'E-Way Bill Generation', 'GST Audit']
    },
    {
      icon: <Briefcase size={40} className="text-gold" />,
      title: 'Accounting & Bookkeeping',
      desc: 'Meticulous maintenance of books of accounts in compliance with accounting standards using modern cloud-based software.',
      price: 'Starting from $299/mo',
      benefits: ['Monthly Financial Reports', 'Bank Reconciliation', 'Payroll Processing']
    },
    {
      icon: <Building size={40} className="text-gold" />,
      title: 'Company Incorporation',
      desc: 'Seamless registration of Private Limited, LLP, OPC, or Public Limited companies with end-to-end documentation.',
      price: 'Starting from $499',
      benefits: ['Name Approval', 'DIN & DSC Procurement', 'MoA & AoA Drafting']
    },
    {
      icon: <Scale size={40} className="text-gold" />,
      title: 'Audit & Assurance',
      desc: 'Statutory, internal, and tax audits providing independent assurance on the true and fair view of financial statements.',
      price: 'Custom Quote',
      benefits: ['Statutory Audit', 'Internal Audit', 'Risk Assessment']
    },
    {
      icon: <LineChart size={40} className="text-gold" />,
      title: 'Financial Advisory',
      desc: 'Strategic financial planning, project reports, CMA data preparation, and assistance in securing business loans.',
      price: 'Custom Quote',
      benefits: ['Project Reports', 'CMA Data', 'Valuation Services']
    }
  ];

  return (
    <div className="page-content">
      <div className="page-header">
        <div className="container">
          <h1 className="animate-fade-in-up">Premium Services</h1>
          <p className="page-subtitle animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Comprehensive financial, tax, and corporate solutions tailored for success.
          </p>
        </div>
      </div>
      
      <section className="section">
        <div className="container">
          <div className="services-page-grid">
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className="glass-card service-detail-card animate-fade-in-up"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-light-gray flex-grow mb-4">{service.desc}</p>
                
                <div className="service-price">{service.price}</div>
                
                <ul className="service-benefits">
                  {service.benefits.map((benefit, bIdx) => (
                    <li key={bIdx}>
                      <Check size={16} className="text-gold mt-1 shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/contact" className="btn-secondary w-full mt-auto">
                  Enquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
