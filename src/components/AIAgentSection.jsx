import { useState, useRef, useEffect } from 'react';
import { Bot, MessageSquareText, Send, User } from 'lucide-react';

/* ─── Local knowledge base ─── */
const KB = {
  'what is the 4p3x verse': 'The 4P3X Verse™ is a modular AI-assisted product ecosystem built from one reusable dashboard + PWA architecture. It\'s not a collection of random demos — it\'s a structured product-building system where one controlled base can be refactored into many sector-ready software platforms across different industries.',
  'how does demo mode': 'Demo Mode uses sample/local data to show the full product experience. Live Mode switches off demo data and connects to a real backend (like Supabase or Firebase) for real users, real records, authentication, and persistent sync. Demo Mode shows the product. Live Mode runs the product.',
  'live mode': 'Demo Mode uses sample/local data to show the full product experience. Live Mode switches off demo data and connects to a real backend (like Supabase or Firebase) for real users, real records, authentication, and persistent sync. Demo Mode shows the product. Live Mode runs the product.',
  'investors': 'The 4P3X Verse™ is investor-ready in the sense that each demo has a clear path to commercialisation. Ciaran is seeking investors, strategic partners, sector specialists, and grant funders to help take one or more projects from advanced demo to live deployment. The value is not just one app — it\'s the repeatable architecture, the refactoring method, and the ability to generate many product directions from one controlled base.',
  'invest': 'Ciaran is actively seeking investment, strategic partnerships, grant funding, and sector expertise to take the strongest 4P3X Verse™ projects from advanced demo to live deployment. Contact kyzelkreates@gmail.com to start a conversation.',
  'how quickly': 'In many cases, Ciaran can take a messy concept and produce a working prototype within around 24 hours, and a more complete functional demo within approximately a week, depending on complexity, integrations, and validation needs. This is possible because of the reusable base architecture and AI-assisted build workflow.',
  'prototype': 'In many cases, Ciaran can take a messy concept and produce a working prototype within around 24 hours, and a more complete functional demo within approximately a week. This speed comes from the reusable base architecture, configurable data models, and AI-assisted development workflow.',
  'why only 10': 'The 10 featured projects were specifically selected to demonstrate the range of the architecture across different sectors. The wider pipeline contains many more product directions and sector variants, but the portfolio focuses on a clear, high-quality selection rather than an overwhelming list.',
  'modular': 'The modular architecture means one base system can be refactored into different sector products by changing the content model, branding, workflows, data structure, AI guidance layer, dashboard role, PWA role, and backend connection — while keeping the core system pattern intact and reusable.',
  'backend': 'Each demo is designed to connect to backends like Supabase, Firebase, or custom API solutions. The demo-to-live path means: switch off demo data, connect the backend, complete user testing and validation, then deploy. No rebuild required.',
  'supabase': 'Supabase is one of the planned backend options for live deployment. Each demo is backend-ready — the connection replaces demo data with real authentication, database records, and sync. Firebase and custom backends are also compatible.',
  'what sectors': 'The architecture can serve: health and therapy support, workforce training and onboarding, fleet and transport safety, community welfare coordination, career and employability, wellbeing and burnout recovery, animal care education, compliance and quantum readiness, reputation and crisis management, and many more.',
  'therapylink': 'TherapyLink™ is a therapy-support dashboard and patient/client PWA concept for guided support, check-ins, resources, progress visibility and backend-ready care workflows. Safety note: it\'s a workflow and support tool only — it does not replace clinical judgement or emergency services.',
  'autoskill': 'AutoSkill OS™ is a modular training, onboarding and skills-development system with employee PWA pathways, progress tracking and configurable training content. It can become a company onboarding system, compliance training platform, or internal skills academy.',
  'fleet': 'Big V\'s Best Routes Fleet OS™ is a safety-first fleet navigation and compliance platform with vehicle-aware routing, driver PWA, controller workflows, and AI advisory intelligence. Advisory only — does not guarantee route legality or compliance.',
  'responselink': 'ResponseLink OS™ is a community welfare coordination system with command dashboard, responder PWA, service-user PWA, welfare visits, check-ins, and escalation visibility. It can become a charity outreach platform, council welfare visit system, or volunteer coordination tool.',
  'careerlink': 'CareerLink OS™ is a career-support platform for job pathways, skills evidence, personal development, coaching and user-facing guided support. It can become a job coach platform, college employability portal, or supported employment system.',
  'burnout recovery': 'Burnout Recovery OS™, powered by 4P3X Intelligent AI™ and created by Kyzel Kreates™, is a full-stack AI-powered burnout and wellbeing recovery platform with a Clinician Intelligence OS for practitioners and a Patient PWA for participants. Clinicians track patient risk, weekly anxiety trends, check-ins and escalation alerts from a live command dashboard. Patients log mood, complete recovery sessions, access breathing exercises and journal — all with an embedded AI advisory layer. Live at burnoutrecoveryos.vercel.app. Safety note: advisory only — not a replacement for clinical judgement, medical advice or emergency services.',
  'four paws': 'Four Paws Training and Enrichment Academy™ is a pet-training platform with course modules, lesson delivery, quizzes, progress tracking and certificate-ready learning flows. It can become a dog trainer SaaS, pet owner learning platform, or multi-course membership system.',
  'quantum': 'Quantum Compliance OS™ is a defensive compliance and readiness platform for assessing cryptographic exposure, quantum-readiness, evidence gaps and defensive security planning. Defensive use only — does not provide offensive cyber functionality.',
  'trustsheild': 'TrustSheild OS™ is a reputation monitoring and crisis-response system with incident triage, reputation risk workflows, advisory response planning and dashboard oversight. Advisory only — does not guarantee reputation outcomes or legal protection.',
  'ciaran': 'Ciaran Matthew Kelly / Kyzel Kreates™ is a neurodivergent systems thinker who works best in focused, structured environments. He sees projects as connected systems and naturally breaks complex ideas into structured workflows. After around four months of AI-assisted development, he has built a portfolio of advanced functional demos across multiple sectors.',
  'neurodivergent': 'Ciaran\'s neurodivergent thinking is presented as a professional strength. He naturally sees architecture, workflows, and product connections quickly — almost like an internal development team working in parallel. This led to the creation of 4P3X Intelligent AI™ to help translate complex system thinking into clear language for investors, employers, and non-technical users.',
  'kyzel': 'Kyzel Kreates™ is the professional identity of Ciaran Matthew Kelly, the creator of the 4P3X Verse™ portfolio. Contact: kyzelkreates@gmail.com | 07513621668',
  'contact': 'You can reach Ciaran at kyzelkreates@gmail.com or call 07513621668. He\'s open to investment, grant opportunities, sector partnerships, technical collaboration, and organisations that want to help take one or more demos into live deployment.',
  '4p3x intelligent ai': '4P3X Intelligent AI™ is a portfolio-native explainer embedded within the 4P3X Verse™ ecosystem. It is designed to explain architecture, projects, use cases, roadmap, demo/live model, and funding opportunities clearly to both technical and non-technical visitors.',
  'architecture': 'The 4P3X Verse™ architecture flow: Reusable Base → Controlled Refactor → Sector Variant → Dashboard + PWA → AI Guidance Layer → Demo/Live Toggle → Backend-Ready Product. The same base supports dashboards, installable PWAs, demo/live mode switching, progress tracking, reporting, evidence capture, AI guidance, backend-ready workflows, and sector-specific user journeys.',
  'pwa': 'Each 4P3X Verse™ variant ships with a PWA (Progressive Web App) layer, allowing users to install the product on mobile or desktop directly from a browser — no app store required. The PWA layer is part of the reusable base and is adapted per sector.',
  'grant': 'Several 4P3X Verse™ products have strong grant-funding potential due to their public benefit focus: community welfare coordination, safer transport, employability support, wellbeing recovery, training access, and defensive compliance readiness. Grant funding could support live deployment, user testing, safeguarding review, and sector validation.',
  'funding': 'Ciaran is seeking investors, strategic partners, sector specialists, grant funders, and organisations that want to help take one or more projects from advanced demo to live deployment. Options include investing in one product, partnering on a sector variant, funding a public benefit pilot, or supporting backend deployment.',
  'kyzel clarity ai': 'Kyzel Clarity AI™ is the 4P3X Verse™ communication and explanation assistant. It was created by Ciaran / Kyzel Kreates™ to help translate complex system-based thinking into clear explanations for investors, employers, clients, funders, family, and non-technical people. It explains projects, architecture, demo/live mode, product value, skills demonstrated, and the wider 4P3X Verse™ ecosystem. It supports PDF generation, voice conversation, project comparison, pitch coaching, evidence packs, and future AI provider configuration. With a different knowledge base, the same system could help other people or organisations explain their own knowledge, projects, services, training, or business clearly.',
  'why did ciaran build kyzel clarity': 'Ciaran built Kyzel Clarity AI™ because he often thinks in systems, patterns, and highly connected structures. Explaining those ideas in a simple, linear way can be difficult. Kyzel Clarity AI™ bridges that gap — it translates fast, system-based thinking into structured language that investors, employers, clients, and non-technical people can understand. It gives him a way to explain his work without losing the meaning behind it.',
  'how does kyzel clarity help': 'Kyzel Clarity AI™ helps Ciaran explain what each project does, why it matters, how the 4P3X Verse™ ecosystem connects, his modular architecture, demo/live mode, investor wording, employer/CV wording, project summaries, difficult questions, PDF/project packs, and how to practise or refine explanations. It acts as a personal communication support layer.',
  'neurodivergent communication': 'Ciaran’s neurodivergent thinking is a professional strength — he sees architecture, workflows, and product connections quickly. Kyzel Clarity AI™ does not pathologise this. Instead it acts as a communication bridge: it helps translate fast, connected, system-based thinking into clear structured language for any audience. The same approach could support other neurodivergent thinkers, students, founders, and organisations.',
  'how could kyzel clarity help others': 'With a different knowledge base, Kyzel Clarity AI™ could become a personal CV assistant, neurodivergent communication tool, business explanation assistant, founder pitch assistant, student project explainer, grant application support, client onboarding assistant, technical documentation assistant, or training guide. The core idea: load the system with the right knowledge, then let the assistant translate it for the right audience.',
  'what makes kyzel clarity different': 'Unlike a generic chatbot, Kyzel Clarity AI™ is project-aware and built around Ciaran’s specific work, thinking style, communication needs, and the 4P3X Verse™ architecture. It uses a structured knowledge base, audience-aware reasoning, local-first PWA design, voice layer, PDF generation, and multi-agent routing — all without requiring a cloud API to function.',
  'skills kyzel clarity demonstrates': 'Kyzel Clarity AI™ demonstrates: AI-assisted product design, prompt engineering, modular system planning, local-first PWA thinking, UI/UX structure, project knowledge modelling, multi-agent architecture, PDF/report generation planning, voice interaction planning, audience-specific communication design, portfolio storytelling, backend-ready planning, API safety thinking, product positioning, and fast idea-to-working-demo execution.',
  'can kyzel clarity become a real product': 'Yes. Kyzel Clarity AI™ already runs as a live deployed product at 4p3xkyzelclarityai.netlify.app. In its current form it is a local-first demo. With further development it can connect to a backend AI provider proxy, user authentication, live knowledge editing, saved profiles, downloadable document storage, and real-time project updates — becoming a full AI communication product.',
  'different knowledge base': 'If you replace the knowledge base in Kyzel Clarity AI™, the same system can serve a different person, business, team, school, charity, founder, or organisation. It can become any kind of AI explanation assistant — from a personal CV tool to a business knowledge-base assistant to a training guide to a grant application support system.',
  'how does kyzel clarity fit 4p3x verse': 'Kyzel Clarity AI™ is the communication and explanation layer of the 4P3X Verse™. It helps explain the base architecture, product variants, modular refactoring system, AI layers, demo/live mode structure, project categories, technical skills, and the business and funding potential of the entire ecosystem. It gives visitors, investors, employers, and clients a way to ask questions and understand how everything connects.',
};

function findAnswer(input) {
  const q = input.toLowerCase().replace(/[™®]/g, '').trim();
  for (const [key, answer] of Object.entries(KB)) {
    if (q.includes(key)) return answer;
  }
  // Fuzzy fallback
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return 'Hello! I\'m 4P3X Intelligent AI™, the portfolio explainer for the 4P3X Verse™. Ask me about any project, the modular architecture, demo/live mode, investment opportunities, or how these products can be deployed live.';
  }
  if (q.includes('help') || q.includes('what can you')) {
    return 'I can answer questions about: the 4P3X Verse™ concept, individual projects (TherapyLink™, AutoSkill OS™, Fleet OS, ResponseLink OS™, CareerLink OS™, Burnout Recovery OS™, Four Paws Academy™, Quantum Compliance OS™, TrustSheild OS™, and Kyzel Clarity AI™), the modular architecture, Demo vs Live mode, investment and grant opportunities, Ciaran’s background, and how to get in touch.';
  }
  return 'Great question! I\'m best at explaining the 4P3X Verse™ projects, the modular architecture, demo/live mode, investment paths, and Ciaran\'s background. Try asking something like: "What is the 4P3X Verse?", "How does Demo Mode work?", "Which projects suit investors?", or "What sectors does the architecture serve?"';
}

const suggested = [
  'What is the 4P3X Verse™?',
  'How does Demo Mode become Live Mode?',
  'Which projects are best for investors?',
  'How was one base refactored into ten demos?',
  'How quickly can Ciaran prototype a product?',
  'What sectors can this architecture serve?',
  'What is 4P3X Intelligent AI™?',
  'How can I invest or partner?',
  'What is Kyzel Clarity AI™?',
  'How could Kyzel Clarity AI™ help other people?',
];

export default function AIAgentSection() {
  const [messages, setMessages] = useState([
    {
      role: 'agent',
      text: 'Hello — I\'m 4P3X Intelligent AI™, the portfolio explainer for the 4P3X Verse™. Ask me about any project, the modular architecture, demo/live mode, investment opportunities, or how these products can be deployed live.',
    },
  ]);
  const [input, setInput] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text) => {
    const q = text || input;
    if (!q.trim()) return;
    const answer = findAnswer(q);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: q },
      { role: 'agent', text: answer },
    ]);
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  };

  return (
    <div className="section-wrap dark-panel" id="ai-agent">
      <section className="section ai-agent-section">
        <div className="agent-shell">
          <div>
            <span className="eyebrow">Embedded AI Portfolio Explainer</span>
            <h2 style={{ color: 'var(--purple)' }}>4P3X Intelligent AI™</h2>
            <p style={{ marginBottom: 18 }}>
              4P3X Intelligent AI™ is a portfolio-native explainer. It is designed to explain Ciaran's
              architecture, projects, use cases, roadmap, demo/live model, and funding opportunities clearly
              to technical and non-technical visitors.
            </p>
            <p style={{ marginBottom: 18 }}>
              It can answer questions about any of the 10 featured systems, the modular architecture,
              what Demo Mode vs Live Mode means, what backend would be needed for live deployment,
              investment paths, grant-readiness, and how to get involved.
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--muted2)', margin: 0 }}>
              ⓘ This is a knowledge-base explainer, not a live AI API connection. It is designed to give
              accurate, curated answers about the portfolio. No backend-only secrets are used.
            </p>

            <div style={{ marginTop: 28 }}>
              <h4 style={{ marginTop: 0, marginBottom: 14 }}>Suggested Questions</h4>
              <div className="question-list">
                {suggested.map((q) => (
                  <button key={q} onClick={() => send(q)} aria-label={`Ask: ${q}`}>{q}</button>
                ))}
              </div>
            </div>
          </div>

          <div className="chat-mock">
            <div className="chat-header">
              <Bot size={18} aria-hidden="true" />
              <span>4P3X Intelligent AI™ Portfolio Agent</span>
              <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.72rem', color: 'var(--green)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', boxShadow: '0 0 8px var(--green)' }} />
                Active
              </span>
            </div>

            <div className="chat-messages" aria-live="polite" aria-label="Chat conversation">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`chat-bubble${msg.role === 'user' ? ' user-msg' : ''}`}
                  aria-label={msg.role === 'agent' ? 'Agent response' : 'Your message'}
                >
                  {msg.role === 'agent' ? <Bot size={16} aria-hidden="true" /> : <User size={16} aria-hidden="true" />}
                  <span style={{ flex: 1 }}>{msg.text}</span>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            <div className="chat-input-area">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about any project, the architecture, investment, or deployment..."
                aria-label="Ask the portfolio agent"
                rows={3}
              />
              <button
                className="btn primary full"
                onClick={() => send()}
                aria-label="Send message"
                disabled={!input.trim()}
              >
                <Send size={16} /> Ask Portfolio Agent
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
