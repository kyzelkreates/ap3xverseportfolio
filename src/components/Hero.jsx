import { BrainCircuit, Layers3, Rocket, Workflow, Clock, Zap } from 'lucide-react';
import { scrollToSection } from './ScrollToTop.jsx';

const stats = [
  { icon: <Rocket    size={22} />, value: '10',       label: 'Featured Systems' },
  { icon: <Layers3   size={22} />, value: '1',        label: 'Reusable Base Architecture' },
  { icon: <Workflow  size={22} />, value: '∞',        label: 'Sector Applications' },
  { icon: <Clock     size={22} />, value: '24h',      label: 'Idea → Working Prototype' },
  { icon: <Zap       size={22} />, value: '~1 Week',  label: 'Prototype → Functional Product' },
  { icon: <BrainCircuit size={22} />, value: '4 Months', label: 'Into AI-Assisted Development' },
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      {/* Tunnel background */}
      <div className="hero-bg" aria-hidden="true" />

      <div className="hero-content">

        {/* ── Eyebrow ── */}
        <span className="hero-welcome">✦ Welcome to the 4P3X Verse™ ✦</span>

        {/* ── H1 ── */}
        <h1 id="hero-title">
          <span className="gold">4P3X Verse™</span>
          <br aria-hidden="true" />
          <span className="silver">Portfolio</span>
        </h1>

        {/* ── Brand line ── */}
        <p className="hero-brand">
          Powered by 4P3X Intelligent AI™&nbsp;&nbsp;·&nbsp;&nbsp;Created by Kyzel Kreates™
        </p>

        {/* ── Subtitle ── */}
        <p className="hero-lead">
          A modular AI-assisted product ecosystem built from one reusable dashboard&nbsp;+&nbsp;PWA architecture.
        </p>

        {/* ── Core line ── */}
        <p className="demo-live">
          <strong>Demo Mode</strong> shows the product.&nbsp;&nbsp;<strong>Live Mode</strong> runs the product.
        </p>

        {/* ── Positioning statement ── */}
        <p className="hero-position">
          The 4P3X Verse™ demonstrates a first-of-its-kind modular AI-assisted product architecture: one
          reusable base system that can be refactored into multiple sector-ready software platforms — rapidly
          and repeatedly.
        </p>

        {/* ── CTA row ── */}
        <div className="hero-actions" role="group" aria-label="Primary calls to action">
          <button
            className="btn primary"
            onClick={() => scrollToSection('projects')}
            aria-label="Explore all 10 portfolio projects"
          >
            Explore Projects
          </button>
          <button
            className="btn ghost"
            onClick={() => scrollToSection('investors')}
            aria-label="View investor and partner information"
          >
            Investor / Partner Info
          </button>
          <button
            className="btn purple-btn"
            onClick={() => scrollToSection('ai-agent')}
            aria-label="Ask the 4P3X AI Portfolio Explainer"
          >
            Ask the AI Explainer
          </button>
          <button
            className="btn green-btn"
            onClick={() => scrollToSection('contact')}
            aria-label="Contact Ciaran to collaborate or partner"
          >
            Contact / Partner With Me
          </button>
        </div>

        {/* ── Stat cards ── */}
        <div className="stat-grid" role="list" aria-label="Portfolio statistics">
          {stats.map((stat) => (
            <article className="stat-card" key={stat.label} role="listitem">
              <span className="stat-icon" aria-hidden="true">{stat.icon}</span>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>

        {/* ── Credibility note ── */}
        <p className="hero-footnote">
          These 10 systems are selected portfolio examples from a much larger pipeline of concepts,
          sector variants, and build-ready directions.
        </p>

      </div>
    </section>
  );
}
