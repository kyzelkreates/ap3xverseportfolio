import { Mail, Phone, ExternalLink } from 'lucide-react';
import { identityCopy } from '../data/copy.js';

const opportunities = [
  { label: 'Invest in one product',             color: 'var(--gold-light)' },
  { label: 'Partner on a sector variant',        color: 'var(--silver-light)' },
  { label: 'Fund a public benefit pilot',        color: 'var(--green)' },
  { label: 'Support backend / live deployment',  color: 'var(--purple)' },
  { label: 'Fund the 4P3X Verse™ ecosystem',    color: 'var(--gold-light)' },
  { label: 'Provide sector expertise',           color: 'var(--silver-light)' },
  { label: 'Help commercialise one product',     color: 'var(--green)' },
  { label: 'Technical collaboration',            color: 'var(--purple)' },
];

export default function ContactSection() {
  return (
    <div className="section-wrap" id="contact">
      <section className="section contact-section">

        <span className="eyebrow">Contact / Collaborate</span>
        <h2>Interested in Investing, Partnering, or Helping Build the Future?</h2>
        <p style={{ maxWidth: 760, margin: '0 auto 32px' }}>
          Ciaran Matthew Kelly / Kyzel Kreates™ is open to investment, grants, sector partnerships,
          technical collaboration, and opportunities with organisations that understand the value of
          fast modular product development.
        </p>

        {/* Primary contact buttons */}
        <div className="contact-actions">
          <a
            className="btn primary"
            href={`mailto:${identityCopy.contact.email}`}
            aria-label="Send email to Ciaran Kelly"
          >
            <Mail size={16} aria-hidden="true" />
            {identityCopy.contact.email}
          </a>
          <a
            className="btn ghost"
            href={`tel:${identityCopy.contact.phone}`}
            aria-label="Call Ciaran Kelly"
          >
            <Phone size={16} aria-hidden="true" />
            {identityCopy.contact.phone}
          </a>
        </div>

        {/* Opportunity grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
            gap: 14,
            marginTop: 48,
            maxWidth: 900,
            marginLeft: 'auto',
            marginRight: 'auto',
          }}
        >
          {opportunities.map((item) => (
            <a
              key={item.label}
              href={`mailto:${identityCopy.contact.email}?subject=${encodeURIComponent(item.label + ' — 4P3X Verse™')}`}
              className="opportunity-tile"
              style={{ '--tile-color': item.color }}
              aria-label={`Email about: ${item.label}`}
            >
              {item.label}
              <ExternalLink size={12} aria-hidden="true" style={{ flexShrink: 0 }} />
            </a>
          ))}
        </div>

        {/* Safe note */}
        <p style={{ marginTop: 36, fontSize: '0.80rem', color: 'var(--muted2)', maxWidth: 600, margin: '32px auto 0' }}>
          This contact section opens your email client. No form data is collected or stored by this page.
        </p>
      </section>

      <style>{`
        .opportunity-tile {
          padding: 14px 18px;
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: var(--radius-sm);
          background: var(--panel);
          color: var(--tile-color, var(--gold-light));
          font-size: 0.86rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
          cursor: pointer;
          min-height: 52px;
          line-height: 1.4;
        }
        .opportunity-tile:hover,
        .opportunity-tile:focus-visible {
          border-color: var(--tile-color, var(--gold-light));
          box-shadow: 0 0 20px color-mix(in srgb, var(--tile-color, var(--gold-light)) 25%, transparent);
          background: color-mix(in srgb, var(--tile-color, var(--gold-light)) 8%, transparent);
          outline: none;
        }
      `}</style>
    </div>
  );
}
