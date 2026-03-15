import React from 'react';

function About() {
  return (
    <div className="page">
      <section className="about-page">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Who We Are</span>
            <h2>About Ifjona</h2>
            <p className="section-subtitle">
              Building Trust Through Quality & Service
            </p>
          </div>

          <div className="about-content">
            <div className="about-text">
              <p>
                Founded in 2014, we started with a simple mission: to provide customers with 
                high-quality products at affordable prices. Beyond our outstanding customer 
                service, we've become a trusted destination for thousands of satisfied customers.
              </p>
              <p>
                Today, we're proud to offer an extensive selection of products across multiple 
                categories, all carefully curated to meet the diverse needs of our growing community.
              </p>
              
              <div className="stats">
                <div className="stat">
                  <h3>10+</h3>
                  <p>Years Experience</p>
                </div>
                <div className="stat">
                  <h3>50K+</h3>
                  <p>Happy Customers</p>
                </div>
                <div className="stat">
                  <h3>500+</h3>
                  <p>Products</p>
                </div>
                <div className="stat">
                  <h3>25+</h3>
                  <p>Team Members</p>
                </div>
              </div>
            </div>

            <div className="mission-vision">
              <div className="mission-card">
                <div className="card-icon">🎯</div>
                <h3>Our Mission</h3>
                <p>
                  To empower our customers by providing access to quality products, 
                  exceptional service, and a seamless shopping experience.
                </p>
              </div>
              <div className="mission-card">
                <div className="card-icon">🚀</div>
                <h3>Our Vision</h3>
                <p>
                  To become the most trusted and customer-centric e-commerce platform, 
                  known for our integrity, innovation, and commitment to sustainability.
                </p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="features-section">
            <h2>Why Choose Ifjona?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3>Quality First</h3>
                <p>We never compromise on quality. Every product is tested to meet our high standards.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>24/7 Support</h3>
                <p>Our dedicated team is always ready to assist you with any questions or concerns.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3>Fast Delivery</h3>
                <p>Get your orders delivered quickly and safely right to your doorstep.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3>Secure Payments</h3>
                <p>Shop with confidence using our encrypted and secure payment gateway.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                </div>
                <h3>Easy Returns</h3>
                <p>Not satisfied? No problem. We offer hassle-free returns and refunds.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3>Best Prices</h3>
                <p>Competitive pricing without compromising quality. Great value for your money.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;