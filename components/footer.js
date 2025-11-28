class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: #FFF5E6;
          padding: 4rem 2rem;
          color: #4B5563;
        }
        
        :host(.dark) {
          background-color: #111827;
          color: #D1D5DB;
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
          margin-bottom: 3rem;
        }
        
        .footer-column h3 {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          color: #7E5BFF;
        }
        
        .dark .footer-column h3 {
          color: #FF7849;
        }
        
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .footer-link {
          text-decoration: none;
          color: inherit;
          transition: color 0.3s ease;
        }
        
        .footer-link:hover {
          color: #7E5BFF;
        }
        
        .dark .footer-link:hover {
          color: #FF7849;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background-color: #E5E7EB;
          color: #4B5563;
          transition: all 0.3s ease;
        }
        
        .dark .social-link {
          background-color: #374151;
          color: #D1D5DB;
        }
        
        .social-link:hover {
          background-color: #7E5BFF;
          color: white;
          transform: translateY(-3px);
        }
        
        .dark .social-link:hover {
          background-color: #FF7849;
        }
        
        .footer-bottom {
          border-top: 1px solid #E5E7EB;
          padding-top: 2rem;
          text-align: center;
        }
        
        .dark .footer-bottom {
          border-top-color: #374151;
        }
        
        @media (max-width: 768px) {
          .footer-content {
            grid-template-columns: 1fr;
          }
        }
      </style>
      <div class="container">
        <div class="footer-content">
          <div class="footer-column">
            <h3>NOMNOM</h3>
            <p>Kas žino — gal kitas mūsų food truck’as stovės būtent prie tavo namų ;)</p>
          </div>
          
          <div class="footer-column">
            <h3>Greiti mygtukai</h3>
            <div class="footer-links">
              <a href="#menu" class="footer-link">Mūsų meniu</a>
              <a href="#" class="footer-link">Mūsų istorija</a>
              <a href="#locations" class="footer-link">Mūsų lokacijos</a>
              <a href="#" class="footer-link">Atsiliepimai</a>
            </div>
          </div>
          
          <div class="footer-column">
            <h3>Susisiekti</h3>
            <div class="footer-links">
              <a href="tel:+380663576462" class="footer-link">+380 66 357 64 62</a>
              <a href="gmail:contact@nomnom.lt" class="footer-link">contact@nomnom.lt</a>
              <p>Vilnius, Lietuva</p>
            </div>
          </div>
          
          <div class="footer-column">
            <h3>Follow Us</h3>
            <div class="social-links">
              <a href="#" class="social-link">
                <i data-feather="instagram"></i>
              </a>
              <a href="#" class="social-link">
                <i data-feather="facebook"></i>
              </a>
              <a href="#" class="social-link">
                <i data-feather="twitter"></i>
              </a>
              <a href="#" class="social-link">
                <i data-feather="map-pin"></i>
              </a>
            </div>
          </div>
        </div>
        
        <div class="footer-bottom">
          <p>&copy; ${new Date().getFullYear()} NOMNOM. All rights reserved.</p>
        </div>
      </div>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);