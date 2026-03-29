export default function Footer() {
  const shopLinks = ['New Arrivals', 'Best Sellers', 'Sale', 'Gift Cards', 'All Products'];
  const helpLinks = ['FAQ', 'Shipping Policy', 'Returns', 'Track Order', 'Contact Us'];
  const companyLinks = ['About Us', 'Careers', 'Press', 'Sustainability', 'Affiliates'];

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Brand */}
            <div className="footer-brand">
              <a href="/" aria-label="Mansa Marketplace — Home">
                <span className="logo-text">Mans<span>a</span></span>
              </a>
              <p className="footer-tagline">
                Curated collections for the discerning shopper. Quality products, seamless experience, delivered to your door.
              </p>
              <div className="footer-social" aria-label="Social media links">
                <a href="#" className="social-link" aria-label="Follow us on Instagram" rel="noopener noreferrer">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Follow us on Twitter" rel="noopener noreferrer">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Follow us on Pinterest" rel="noopener noreferrer">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.17 1.22-5.17s-.31-.62-.31-1.55c0-1.45.84-2.54 1.88-2.54.89 0 1.32.67 1.32 1.47 0 .9-.57 2.24-.87 3.48-.25 1.04.52 1.88 1.54 1.88 1.84 0 3.08-2.37 3.08-5.17 0-2.13-1.43-3.62-3.48-3.62-2.37 0-3.76 1.78-3.76 3.61 0 .72.27 1.48.62 1.9.07.08.08.15.06.23l-.23.95c-.04.15-.12.18-.28.11-1.04-.48-1.69-2-1.69-3.22 0-2.62 1.9-5.02 5.49-5.02 2.88 0 5.12 2.05 5.12 4.79 0 2.86-1.8 5.16-4.3 5.16-.84 0-1.63-.44-1.9-.95l-.52 1.93c-.19.72-.69 1.62-1.02 2.17.77.24 1.58.37 2.41.37 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>
                <a href="#" className="social-link" aria-label="Follow us on Facebook" rel="noopener noreferrer">
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h3 className="footer-col-title">Shop</h3>
              <nav className="footer-links" aria-label="Shop links">
                {shopLinks.map((link) => (
                  <a key={link} href="#" className="footer-link">{link}</a>
                ))}
              </nav>
            </div>

            {/* Help Links */}
            <div>
              <h3 className="footer-col-title">Help</h3>
              <nav className="footer-links" aria-label="Help links">
                {helpLinks.map((link) => (
                  <a key={link} href="#" className="footer-link">{link}</a>
                ))}
              </nav>
            </div>

            {/* Company Links */}
            <div>
              <h3 className="footer-col-title">Company</h3>
              <nav className="footer-links" aria-label="Company links">
                {companyLinks.map((link) => (
                  <a key={link} href="#" className="footer-link">{link}</a>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-inner">
            <p className="footer-legal">
              © {new Date().getFullYear()} Mansa Marketplace. All rights reserved.{' '}
              <a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a> · <a href="#">Cookie Policy</a>
            </p>
            <div className="footer-payment" aria-label="Accepted payment methods">
              <span className="payment-icon">VISA</span>
              <span className="payment-icon">MC</span>
              <span className="payment-icon">AMEX</span>
              <span className="payment-icon">PayPal</span>
              <span className="payment-icon">UPI</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
