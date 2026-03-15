import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [isLaunched, setIsLaunched] = useState(false);

  useEffect(() => {
    // Fixed launch date: March 30, 2026 at midnight
    const launchDate = new Date('2026-03-30T00:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const difference = launchDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
        setIsLaunched(false);
      } else {
        // Countdown has ended - show zeros
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
        setIsLaunched(true);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">Coming Soon</div>
          <h1 className="hero-title">
            Your Next-Gen <span className="highlight">E-Commerce</span> Experience
          </h1>
          <p className="hero-subtitle">
            Ifjona is launching soon with an exceptional shopping experience. 
            Quality products, seamless service, and everything you need in one place.
          </p>
          
          {/* Countdown Timer */}
          <div className="countdown">
            {!isLaunched ? (
              <>
                <h3>Launch Countdown</h3>
                <div className="countdown-grid">
                  <div className="time-box">
                    <span className="time-number">{timeLeft.days}</span>
                    <span className="time-label">Days</span>
                  </div>
                  <div className="time-box">
                    <span className="time-number">{timeLeft.hours}</span>
                    <span className="time-label">Hours</span>
                  </div>
                  <div className="time-box">
                    <span className="time-number">{timeLeft.minutes}</span>
                    <span className="time-label">Minutes</span>
                  </div>
                  <div className="time-box">
                    <span className="time-number">{timeLeft.seconds}</span>
                    <span className="time-label">Seconds</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="launch-message">
                <h3>🎉 We're Now Live!</h3>
                <p>Welcome to Ifjona - Your shopping experience starts now!</p>
              </div>
            )}
          </div>

          <div className="hero-cta">
            <Link to="/about" className="btn-primary">Learn More</Link>
            <Link to="/shop" className="btn-secondary">Browse Products</Link>
          </div>
        </div>
        
        <div className="hero-decoration">
          <div className="circle-1"></div>
          <div className="circle-2"></div>
          <div className="circle-3"></div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-preview">
        <div className="container">
          <h2>Why Choose Ifjona?</h2>
          <div className="features-grid-small">
            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h4>Quality First</h4>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4>24/7 Support</h4>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h4>Fast Delivery</h4>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h4>Secure Payments</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;