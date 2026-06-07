import { Handshake, LineChart, ShieldCheck, Target, Globe, Leaf, Users, Rocket } from 'lucide-react';

const investorItems = [
  {
    icon: <Target size={22} />,
    title: 'Why This Matters',
    text: 'This portfolio shows more than single-app development. It shows a repeatable product-generation system: one reusable architecture, multiple live hosted demos, rapid refactoring, and a clear demo-to-live conversion path.',
    color: 'gold',
  },
  {
    icon: <LineChart size={22} />,
    title: 'Why the Architecture Is Different',
    text: 'The value is not just one app. The value is the repeatable architecture, the refactoring method, the demo/live deployment path, and the ability to generate many different product directions from one controlled base.',
    color: 'silver',
  },
  {
    icon: <Globe size={22} />,
    title: 'Why It Scales',
    text: 'Modular software, AI tools, and PWA systems already exist. This portfolio demonstrates Ciaran\'s own practical system for turning one reusable base architecture into many sector-ready software products.',
    color: 'purple',
  },
  {
    icon: <Rocket size={22} />,
    title: 'Why Now',
    text: 'After only around four months of AI-assisted development, this portfolio demonstrates a range of advanced functional demos across health, training, fleet, welfare, wellbeing, compliance and more.',
    color: 'green',
  },
  {
    icon: <ShieldCheck size={22} />,
    title: 'Grant / Public Benefit Paths',
    text: 'Several variants support public benefit: training access, wellbeing recovery, community welfare coordination, safer transport workflows, employability support, and defensive compliance readiness.',
    color: 'gold',
  },
  {
    icon: <Handshake size={22} />,
    title: 'Sector Partnership Opportunities',
    text: 'A sector partner can provide domain knowledge, user access and operational feedback while Ciaran provides rapid product thinking, architecture and AI-assisted build capability.',
    color: 'purple',
  },
  {
    icon: <Users size={22} />,
    title: 'Commercial Paths',
    text: 'Options include investing in one product, partnering on a sector variant, funding a public benefit pilot, supporting backend/live deployment, or funding the full 4P3X Verse™ ecosystem.',
    color: 'silver',
  },
  {
    icon: <Leaf size={22} />,
    title: 'Demo-to-Live Deployment Roadmap',
    text: 'Each demo has a clear path to live deployment: switch off demo data, connect a backend, complete user testing, apply sector validation and compliance review, then launch.',
    color: 'green',
  },
];

const colorMap = {
  gold:   { border: 'var(--gold-line)',   icon: 'var(--gold-light)', bg: 'rgba(201,162,39,0.12)' },
  silver: { border: 'var(--silver-line)', icon: 'var(--silver-light)', bg: 'rgba(200,208,220,0.08)' },
  purple: { border: 'var(--purple-line)', icon: 'var(--purple)',      bg: 'rgba(155,48,255,0.12)' },
  green:  { border: 'var(--green-line)',  icon: 'var(--green)',       bg: 'rgba(61,255,160,0.1)' },
};

export default function InvestorSection() {
  return (
    <div className="section-wrap purple-panel" id="investors">
      <section className="section investor-section">
        <span className="eyebrow">Investor / Partner / Funding</span>
        <h2>Seeking Investors, Partners, Sector Specialists &amp; Grant Funders</h2>
        <p style={{ maxWidth: 860, marginBottom: 0 }}>
          The 4P3X Verse™ portfolio demonstrates a repeatable product-building system, not a single isolated app.
          One reusable software base has been adapted into multiple sector-ready products across health support,
          workforce training, fleet safety, welfare response, employability, wellbeing, animal care, compliance,
          and reputation risk.
        </p>

        <div className="four-col" style={{ marginTop: 40 }}>
          {investorItems.map((item) => {
            const c = colorMap[item.color];
            return (
              <article
                className="glass-card"
                key={item.title}
                style={{ borderColor: c.border }}
              >
                <span className="card-icon" style={{ color: c.icon, background: c.bg }} aria-hidden="true">
                  {item.icon}
                </span>
                <h3 style={{ color: c.icon }}>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>

        {/* Grant-ready section */}
        <div className="wide-card green-card" style={{ marginTop: 40 }}>
          <h3 style={{ color: 'var(--green)', marginBottom: 14 }}>Grant-Ready Public Benefit</h3>
          <p style={{ marginBottom: 14 }}>
            The 4P3X Verse™ includes several public-benefit directions, including community welfare coordination,
            safer transport workflows, employability support, wellbeing recovery, training access, and defensive
            compliance readiness. Each product can be piloted as a focused sector solution while still benefiting
            from the reusable base architecture.
          </p>
          <p style={{ margin: 0 }}>
            Grant funding could support accessibility improvements, live backend deployment, user testing,
            safeguarding reviews, sector expert validation, reporting features, and public-benefit pilots.
          </p>
        </div>

        {/* Pipeline statement */}
        <div className="wide-card investor-callout" style={{ marginTop: 24 }}>
          <h3 style={{ color: 'var(--gold-light)', marginBottom: 14 }}>Pipeline Statement</h3>
          <p style={{ margin: 0 }}>
            Only 10 projects are featured in this portfolio. They were selected to show the range of the
            architecture across different sectors. The wider pipeline contains many more product directions,
            but the portfolio focuses on a clear, high-quality selection rather than overwhelming visitors.
            Ciaran is actively seeking investors, strategic partners, sector specialists, grant funders, and
            organisations that want to help take one or more of these projects from advanced demo to live deployment.
          </p>
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <a
            className="btn primary"
            href="mailto:kyzelkreates@gmail.com"
            style={{ fontSize: '1rem', padding: '16px 36px' }}
          >
            Get In Touch — Investor / Partner Enquiry
          </a>
        </div>
      </section>
    </div>
  );
}
