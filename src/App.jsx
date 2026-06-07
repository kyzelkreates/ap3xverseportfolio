import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ConceptSection from './components/ConceptSection.jsx';
import PersonalSection from './components/PersonalSection.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import InvestorSection from './components/InvestorSection.jsx';
import AIAgentSection from './components/AIAgentSection.jsx';
import ContactSection from './components/ContactSection.jsx';
import { usePageLoadTop } from './components/ScrollToTop.jsx';
import { Mail, Phone } from 'lucide-react';

export default function App() {
  // Guarantee page opens at top on every load / refresh
  usePageLoadTop();

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Header />

      <main id="main-content">
        {/* ── Hero ── */}
        <Hero />
        <div className="section-divider" aria-hidden="true" />

        {/* ── Architecture / Concept ── */}
        <ConceptSection />
        <div className="section-divider" aria-hidden="true" />

        {/* ── About the Builder ── */}
        <PersonalSection />
        <div className="section-divider" aria-hidden="true" />

        {/* ── Projects ── */}
        <ProjectsSection />
        <div className="section-divider" aria-hidden="true" />

        {/* ── Investors ── */}
        <InvestorSection />
        <div className="section-divider" aria-hidden="true" />

        {/* ── AI Explainer ── */}
        <AIAgentSection />
        <div className="section-divider" aria-hidden="true" />

        {/* ── Contact ── */}
        <ContactSection />
      </main>

      {/* ── Footer ── */}
      <footer className="site-footer" role="contentinfo">
        <div className="footer-brand">Welcome to the 4P3X Verse™</div>
        <p className="footer-sub">
          Powered by 4P3X Intelligent AI™ &nbsp;·&nbsp; Created by Kyzel Kreates™
        </p>

        <div className="footer-contact">
          <span style={{ color: 'var(--silver-dim)', fontSize: '0.88rem', fontWeight: 600 }}>
            Ciaran Matthew Kelly / Kyzel Kreates™
          </span>
          <a href="mailto:kyzelkreates@gmail.com" aria-label="Email Ciaran Kelly">
            <Mail size={14} aria-hidden="true" /> kyzelkreates@gmail.com
          </a>
          <a href="tel:07513621668" aria-label="Call Ciaran Kelly">
            <Phone size={14} aria-hidden="true" /> 07513621668
          </a>
        </div>

        <p className="footer-sub" style={{ maxWidth: 600, margin: '0 auto 12px', fontSize: '0.83rem' }}>
          Seeking investors, partners, sector specialists, grant funders, and funding opportunities.
        </p>

        <p className="footer-legal">
          Demo Mode shows the product. Live Mode runs the product.&nbsp;·&nbsp;
          © {new Date().getFullYear()} Kyzel Kreates™ / Ciaran Matthew Kelly. All rights reserved.&nbsp;·&nbsp;
          No backend-only secrets are exposed in this frontend.
        </p>
      </footer>
    </>
  );
}
