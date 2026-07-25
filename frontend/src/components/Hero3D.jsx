import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck, TrendingUp, Users } from "lucide-react";
import "./Hero3D.css";

const Hero3D = () => {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);

  const totalFrames = 91;

  const images = useRef([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [currentFrame, setCurrentFrame] = useState(0);

  // Vite imports every jpg in the folder
  const frameModules = import.meta.glob(
    "../assets/3d-frames/*.jpg",
    {
      eager: true,
      import: "default",
    }
  );

  // Sort frames numerically
  const frameUrls = Object.entries(frameModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, url]) => url);

  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const img = images.current[index];
    if (!img || !img.complete) return;

    const ctx = canvas.getContext("2d");

    const container = canvas.parentElement;
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;

    const scale = Math.max(
      canvas.width / img.width,
      canvas.height / img.height
    );

    const x = (canvas.width - img.width * scale) / 2;
    const y = (canvas.height - img.height * scale) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  // Preload images
  useEffect(() => {
    const loadedImages = [];
    let loadedCount = 0;

    Promise.all(
      frameUrls.map((url) => {
        return new Promise((resolve) => {
          const img = new Image();

          img.onload = () => {
            loadedCount++;
            setImagesLoaded(loadedCount);
            resolve(img);
          };

          img.onerror = () => {
            console.error("Failed to load:", url);
            resolve(null);
          };

          img.src = url;
        });
      })
    ).then((imgs) => {
      imgs.forEach((img) => {
        if (img) loadedImages.push(img);
      });

      images.current = loadedImages;

      if (loadedImages.length > 0) {
        drawFrame(0);
      }
    });
  }, []);

  // Scroll animation
  useEffect(() => {
    const handleScroll = () => {
      if (!heroRef.current) return;

      const heroRect = heroRef.current.getBoundingClientRect();
      const heroHeight = heroRect.height;
      const heroTop = heroRect.top;
      const windowHeight = window.innerHeight;

      const scrollableDistance = heroHeight - windowHeight;
      const scrolledDistance = -heroTop;

      let progress = 0;

      if (scrollableDistance > 0) {
        progress = Math.max(
          0,
          Math.min(1, scrolledDistance / scrollableDistance)
        );
      }

      const frameIndex = Math.floor(progress * (images.current.length - 1));

      if (frameIndex !== currentFrame) {
        setCurrentFrame(frameIndex);
        drawFrame(frameIndex);
      }
    };

    const handleResize = () => {
      drawFrame(currentFrame);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [currentFrame]);

  return (
    <section className="hero-scroll-container" ref={heroRef}>
      <div className="hero-sticky">
        <div className="container hero-container">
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
              Premium Chartered Accountant services tailored for visionary
              businesses and individuals. Experience unparalleled expertise in
              tax, audit, and corporate compliance.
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

        <div className="hero-3d-visual">
          <div className="canvas-container">
            {imagesLoaded < frameUrls.length && (
              <div className="loading-overlay">
                <div className="spinner"></div>

                <span>
                  Loading 3D Experience (
                  {Math.round((imagesLoaded / frameUrls.length) * 100)}%)
                </span>
              </div>
            )}

            <canvas ref={canvasRef} className="hero-canvas"></canvas>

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