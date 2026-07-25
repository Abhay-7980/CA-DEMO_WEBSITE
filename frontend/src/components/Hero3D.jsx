import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import './Hero3D.css';

const Hero3D = () => {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const totalFrames = 91;
  const images = useRef([]);
  const [currentFrame, setCurrentFrame] = useState(0);

  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      let loaded = 0;
      for (let i = 1; i <= totalFrames; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `/src/assets/3d-frames/ezgif-frame-${frameNumber}.jpg`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loaded++;
            setImagesLoaded(loaded);
            resolve();
          };
          img.onerror = resolve; 
        });
        
        images.current.push(img);
      }
      
      if (images.current[0]) {
        drawFrame(0);
      }
    };
    
    loadImages();
  }, []);

  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const img = images.current[index];
    
    if (img && img.complete) {
      const container = canvas.parentElement;
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    }
  };

  // Scroll listener for 3D animation
  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;
      
      const heroRect = heroRef.current.getBoundingClientRect();
      const heroTop = heroRect.top;
      const heroHeight = heroRect.height;
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress within the hero section (which is now multiple vh tall)
      const scrollableDistance = heroHeight - windowHeight;
      const scrolledDistance = -heroTop; // How far we've scrolled past the top of the hero
      
      let progress = 0;
      if (scrollableDistance > 0) {
        progress = Math.max(0, Math.min(1, scrolledDistance / scrollableDistance));
      }
      
      const frameIndex = Math.floor(progress * (totalFrames - 1));
      
      if (frameIndex !== currentFrame) {
        setCurrentFrame(frameIndex);
        drawFrame(frameIndex);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', () => drawFrame(currentFrame));

    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', () => drawFrame(currentFrame));
    };
  }, [currentFrame]);

  return (
    <section className="hero-scroll-container" ref={heroRef}>
      <div className="hero-sticky">
        <div className="container hero-container">
          
          {/* Left Content */}
          <div className="hero-content animate-fade-in-up">
            <div className="badge">
              <ShieldCheck size={16} className="text-gold" />
              <span>Award-Winning Financial Advisory</span>
            </div>
            
            <h1 className="hero-title">
              Empowering Your <br />
              <span className="text-gradient">Financial Future</span>
            </h1>
            
            <p className="hero-description">
              Premium Chartered Accountant services tailored for visionary businesses and individuals. Experience unparalleled expertise in tax, audit, and corporate compliance.
            </p>
            
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary">
                Schedule Consultation <ChevronRight size={18} />
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Services
              </Link>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-icon">
                  <Users size={24} className="text-gold" />
                </div>
                <div className="stat-text">
                  <h4>500+</h4>
                  <p>Premium Clients</p>
                </div>
              </div>
              
              <div className="stat-item">
                <div className="stat-icon">
                  <TrendingUp size={24} className="text-gold" />
                </div>
                <div className="stat-text">
                  <h4>$2B+</h4>
                  <p>Assets Advised</p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        
        {/* Full-bleed right side 3D Visual */}
        <div className="hero-3d-visual">
          <div className="canvas-container">
            {imagesLoaded < totalFrames && (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <span>Loading 3D Experience ({Math.round((imagesLoaded / totalFrames) * 100)}%)</span>
              </div>
            )}
            <canvas ref={canvasRef} className="hero-canvas"></canvas>
            
            {/* Blend mask to smoothly fade the image into the background color */}
            <div className="blend-mask"></div>
            
            <div className="scroll-hint">
              <div className="mouse">
                <div className="wheel"></div>
              </div>
              <span>Scroll to animate</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero3D;
