class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background-color: rgba(255, 245, 230, 0.9);
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }
        
        :host(.dark) {
          background-color: rgba(17, 24, 39, 0.9);
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
        }
        
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .logo {
          font-weight: 800;
          font-size: 1.5rem;
          text-decoration: none;
          color: #7E5BFF;
        }
        
        .dark .logo {
          color: white;
        }
        
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-link {
          text-decoration: none;
          font-weight: 600;
          color: #4B5563;
          position: relative;
          transition: color 0.3s ease;
        }
        
        .dark .nav-link {
          color: #D1D5DB;
        }
        
        .nav-link:hover {
          color: #7E5BFF;
        }
        
        .dark .nav-link:hover {
          color: #FF7849;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: #7E5BFF;
          transition: width 0.3s ease;
        }
        
        .dark .nav-link::after {
          background-color: #FF7849;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #4B5563;
          cursor: pointer;
        }
        
        .dark .mobile-menu-btn {
          color: #D1D5DB;
        }
        
        .theme-toggle {
          background: none;
          border: none;
          cursor: pointer;
          color: #4B5563;
        }
        
        .dark .theme-toggle {
          color: #D1D5DB;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
        
        .logo-highlight {
          color: #FF7849;
        }
      </style>
      <div class="container">
        <a href="#" class="logo">
          <span>NOM</span><span class="logo-highlight">NOM</span>
        </a>
        
        <nav class="nav-links">
          <a href="#menu" class="nav-link">Mūsų meniu</a>
          <a href="#about" class="nav-link">Apie</a>
          <a href="#locations" class="nav-link">Mūsų lokacijos</a>
          <a href="#contact" class="nav-link">Susisiekti</a>
          <button class="theme-toggle">
            <i data-feather="moon" class="hidden dark:block"></i>
            <i data-feather="sun" class="block dark:hidden"></i>
          </button>
        </nav>
        
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
      </div>
    `;
    
    // Add theme toggle functionality
    const themeToggle = this.shadowRoot.querySelector('.theme-toggle');
    themeToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('dark');
      localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
    
    // Check for saved theme preference
    if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  }
}

customElements.define('custom-navbar', CustomNavbar);