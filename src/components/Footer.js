import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <img
              src="/logo.png"
              class="img-fluid rounded-top"
              alt=""
            />
            
            <p>Your everyday marketplace — essentials to electronics, fashion to fresh groceries.</p>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <ul>
              <li><a href="/shop">Electronics</a></li>
              <li><a href="/shop">Fashion</a></li>
              <li><a href="/shop">Home & Living</a></li>
              <li><a href="/shop">Beauty & Care</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Newsletter</h4>
            <p>Get notified when we launch!</p>
            <div className="newsletter">
              <input type="email" placeholder="Your email" />
              <button>Subscribe</button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Ifjona. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;