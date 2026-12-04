'use client';

import { FiFacebook, FiInstagram, FiTwitter } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-main section-shell">
        <div className="footer-about">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark">◒</span>
            <span className="brand-name">
              ARMADIO<span>DI BELLEZZA</span>
            </span>
          </a>
          <p>
            Beautiful things for the woman you are. Discover thoughtfully chosen
            lingerie, ladies' fashion and everyday essentials.
          </p>
          <div className="social-links">
            <a href="#instagram" aria-label="Instagram">
              <FiInstagram />
            </a>
            <a href="#facebook" aria-label="Facebook">
              <FiFacebook />
            </a>
            <a href="#twitter" aria-label="Twitter">
              <FiTwitter />
            </a>
          </div>
        </div>
        <div className="footer-column">
          <h3>MY ACCOUNT</h3>
          <a href="#account">My account</a>
          <a href="#orders">Order tracking</a>
          <a href="#wishlist">My wishlist</a>
          <a href="#cart">Shopping bag</a>
        </div>
        <div className="footer-column">
          <h3>INFORMATION</h3>
          <a href="#about">About us</a>
          <a href="#delivery">Delivery information</a>
          <a href="#privacy">Privacy policy</a>
          <a href="#terms">Terms & conditions</a>
        </div>
        <div className="footer-column">
          <h3>OUR SERVICES</h3>
          <a href="#contact">Contact us</a>
          <a href="#faq">FAQs</a>
          <a href="#returns">Returns & exchanges</a>
          <a href="mailto:hello@armadiodibellezza.com">Email us</a>
        </div>
      </div>
      <div className="footer-bottom section-shell">
        <span>© 2026 ARMADIO DI BELLEZZA. ALL RIGHTS RESERVED.</span>
        <span>
          MADE WITH LOVE, IN GHANA <i>♡</i>
        </span>
        <div className="payment-methods">
          <span>VISA</span>
          <span>•••</span>
          <span>MoMo</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
