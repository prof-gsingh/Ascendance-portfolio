'use client';
import { useState } from 'react';
import { Reveal } from '../primitives/Reveal';
import { SectionMarker } from '../primitives/SectionMarker';
import { Button } from '../primitives/Button';

const PROGRAMMES = [
  { rn: 'I',   type: 'B2B · Institutional',  tag: 'Foreign Universities Entering India',  headline: 'Build your India campus with confidence.', summary: 'End-to-end India market entry and campus enablement for global universities.', img: '/images/ed-programme-1.jpg', anchor: 'programme-i' },
  { rn: 'II',  type: 'B2C · Grades 8–12',     tag: 'Global US High School Diploma',        headline: 'A US High School Diploma, earned alongside your school.', summary: 'Internationally recognised. Earned alongside CBSE, IB, or ISC.', img: '/images/ed-programme-2.jpg', anchor: 'programme-ii' },
  { rn: 'III', type: 'B2C · Pre-Medical',      tag: 'Medical Programmes in Europe',        headline: 'Become a doctor. Build a global future.', summary: 'MBBS in Europe under ₹75 Lakhs. NMC-aligned. English medium.', img: '/images/ed-programme-3.jpg', anchor: 'programme-iii' },
  { rn: 'IV',  type: 'B2C · Entrepreneurial', tag: 'Global Founders Programme',            headline: 'Four years. Five countries. One venture.', summary: 'A four-year undergraduate built around launching a venture.', img: '/images/ed-programme-4.jpg', anchor: 'programme-iv' },
];

function ProgrammeCard({ p }: { p: typeof PROGRAMMES[0] }) {
  const [hover, setHover] = useState(false);
  return (
    <a href={`#${p.anchor}`} onClick={e => { e.preventDefault(); document.getElementById(p.anchor)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'block', textDecoration: 'none', border: 'none', background: 'var(--obsidian-700)', borderRadius: '2px',
        boxShadow: hover ? 'var(--shadow-4), var(--shadow-inset-hairline)' : 'var(--shadow-2), var(--shadow-inset-hairline)',
        overflow: 'hidden', position: 'relative', transition: 'all 320ms var(--ease-out-cinema)',
        borderTop: hover ? '1px solid var(--hairline-brass)' : '1px solid var(--hairline)',
      }}>
      <div style={{
        height: '300px', backgroundImage: `url(${p.img})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative',
        filter: hover ? 'saturate(0.65) brightness(0.78)' : 'saturate(0.5) brightness(0.65)', transition: 'filter 320ms var(--ease-out-cinema)',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(10,11,13,0.55) 0%, rgba(10,11,13,0) 50%, rgba(10,11,13,0.85) 100%)' }} />
        <div style={{ position: 'absolute', top: 24, left: 24, fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-300)' }}>PROGRAMME {p.rn}</div>
        <div style={{ position: 'absolute', top: 24, right: 24, padding: '4px 10px', border: '1px solid var(--hairline-brass)', fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.22em', color: 'var(--brass-300)' }}>{p.type}</div>
      </div>
      <div style={{ padding: '40px 36px 36px' }}>
        <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)', marginBottom: '14px' }}>{p.tag}</div>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '36px', lineHeight: 1.05, letterSpacing: '-0.025em', color: 'var(--silk-100)', margin: 0 }}>{p.headline}</h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', lineHeight: 1.7, color: 'var(--silk-400)', margin: '20px 0 0', maxWidth: '50ch' }}>{p.summary}</p>
        <div style={{ marginTop: '32px', fontFamily: 'var(--font-sans)', fontSize: '10.5px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
          Read the brief <span>↓</span>
        </div>
      </div>
    </a>
  );
}

const FU_SERVICES = [
  ['I',    'Market Entry & Regulatory Advisory', 'Entry strategy, UGC approvals, Foreign Universities in India Regulations 2023 alignment, location feasibility, ongoing compliance.'],
  ['II',   'Strategic Partnerships & Collaborations', 'Joint programmes, dual degrees, articulation pathways, research linkages with Indian institutions.'],
  ['III',  'Faculty & Leadership Staffing', 'Senior recruitment (campus directors, deans), full-time and adjunct faculty, HR structures aligned to global standards.'],
  ['IV',   'Student Recruitment & Admissions', 'Pan-India outreach, school and counsellor networks, admissions funnel from awareness to enrolment.'],
  ['V',    'Campus Setup & Infrastructure', 'Campus planning advisory, vendor identification, project coordination, classroom and lab setup.'],
  ['VI',   'Campus Operations & Management', 'Academic delivery coordination, student services, quality assurance.'],
  ['VII',  'Brand Building & Market Positioning', 'India narrative, brand strategy, communications, public relations, launch campaigns.'],
  ['VIII', 'Industry Integration & Employability', 'Internship and placement partnerships, live projects, centres of excellence.'],
] as const;

function ProgrammeI({ onBriefing }: { onBriefing?: () => void }) {
  return (
    <section id="programme-i" style={{ background: '#111', padding: '160px 48px', borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '32px' }}>Programme I · MMXXIII · Institutional</div>
        </Reveal>
        <Reveal delay={80}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0, maxWidth: '14ch' }}>Build your India campus<br />with confidence.</h2>
        </Reveal>
        <div style={{ marginTop: '64px', display: 'grid', gridTemplateColumns: '7fr 5fr', gap: '96px', alignItems: 'start' }}>
          <Reveal delay={120}>
            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '60ch', margin: 0 }}>
              India is rapidly emerging as one of the most important higher-education destinations globally. With reforms such as the
              National Education Policy 2020 and the Foreign Universities in India Regulations 2023, the country offers a strong
              foundation for global universities to establish and grow. We work with foreign universities to design, launch, and scale
              their India presence - bringing together regulatory insight, academic understanding, and on-ground execution.
            </p>
          </Reveal>
          <Reveal delay={200}>
            <blockquote style={{ margin: 0, padding: '32px', borderLeft: '1px solid var(--brass-400)', background: 'rgba(212,185,126,0.04)', fontFamily: 'var(--font-display)', fontSize: '20px', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.5, color: 'var(--silk-100)', letterSpacing: '-0.005em' }}>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', fontStyle: 'normal', marginBottom: '14px' }}>Why India</div>
              India offers a unique combination of scale, talent, and policy support - the world's largest student population and
              increasing demand for globally-benchmarked education make it a long-term opportunity for international institutions.
            </blockquote>
          </Reveal>
        </div>
        <Reveal delay={260}>
          <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
            {FU_SERVICES.map(([rn, label, desc]) => (
              <div key={rn} style={{ background: 'var(--obsidian-700)', border: '1px solid var(--hairline)', padding: '32px 24px', minHeight: '240px', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-1)', borderRadius: '2px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '28px', color: 'var(--brass-400)', letterSpacing: '0.04em', paddingBottom: '14px', borderBottom: '1px solid var(--hairline)', marginBottom: '20px' }}>{rn}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', fontWeight: 500, color: 'var(--silk-100)', marginBottom: '12px', lineHeight: 1.35 }}>{label}</div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12.5px', lineHeight: 1.65, color: 'var(--silk-400)', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={320}>
          <div style={{ marginTop: '96px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '24px' }}>Engagement Models</div>
            {[['I', 'Advisory-led engagement', 'Strategic counsel on entry, regulation, and partnerships.'], ['II', 'Strategic partnerships or joint ventures', 'Co-built programmes and collaborative academic structures.'], ['III', 'End-to-end support', 'Design, launch, and ongoing operations under one signature.']].map(([rn, name, desc], i) => (
              <div key={rn} style={{ display: 'grid', gridTemplateColumns: '60px 2fr 3fr', gap: '32px', padding: '24px 0', borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)', borderBottom: i === 2 ? '1px solid var(--hairline-strong)' : 'none', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', color: 'var(--brass-400)' }}>{rn}</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '22px', color: 'var(--silk-100)', letterSpacing: '-0.01em' }}>{name}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', color: 'var(--silk-400)', lineHeight: 1.65 }}>{desc}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <div style={{ marginTop: '64px' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Request a Market-Entry Briefing</Button>
        </div>
      </div>
    </section>
  );
}

function ProgrammeII({ onBriefing }: { onBriefing?: () => void }) {
  const GLANCE = [
    ['Grades', 'Grades 8–12'],
    ['Format', 'Online, self-paced, alongside school'],
    ['Subjects available', '100+ - including Marine Biology, Forensic Science, Astronomy, Entrepreneurship, Digital Photography, Game Design, Legal Studies'],
    ['Credit model', 'Transferred from existing curriculum + completion of required US credits'],
    ['Outcome', 'US High School Diploma, school-board qualification, expanded global university applications'],
    ['Pathways', 'USA, Canada, UK, Australia, and other global destinations'],
  ] as const;
  return (
    <section id="programme-ii" style={{ background: 'var(--obsidian-1000)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '32px' }}>Programme II · MMXXI · Student</div></Reveal>
        <Reveal delay={80}><h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0, maxWidth: '14ch' }}>A US High School Diploma,<br />earned alongside<br />your school.</h2></Reveal>
        <Reveal delay={120}><p style={{ marginTop: '48px', fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '64ch' }}>
          Earn an internationally-recognised US High School Diploma while continuing your CBSE, IB, or ISC education. Build a strong academic profile, explore subjects you wouldn't otherwise have access to, and unlock pathways to leading universities worldwide.
        </p></Reveal>
        <Reveal delay={200}>
          <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: '5fr 1fr 5fr', gap: '32px', alignItems: 'stretch' }}>
            <div style={{ background: 'var(--obsidian-700)', padding: '40px', border: '1px solid var(--hairline)', borderRadius: '2px', boxShadow: 'var(--shadow-inset-hairline)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '36px', color: 'var(--brass-400)', marginBottom: '20px' }}>01</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)', marginBottom: '20px' }}>Your School Board</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '32px', color: 'var(--silk-100)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>CBSE · IB · ISC</div>
              <p style={{ marginTop: '20px', fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.7, color: 'var(--silk-400)' }}>Continued without interruption - no school change required.</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '88px', color: 'var(--brass-400)', lineHeight: 1 }}>+</div>
            </div>
            <div style={{ background: 'var(--obsidian-700)', padding: '40px', border: '1px solid var(--hairline-brass)', borderRadius: '2px', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-glow-brass)' }}>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '36px', color: 'var(--brass-400)', marginBottom: '20px' }}>02</div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)', marginBottom: '20px' }}>US High School Diploma</div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '32px', color: 'var(--silk-100)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>Internationally recognised</div>
              <p style={{ marginTop: '20px', fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.7, color: 'var(--silk-400)' }}>Credit-based, online, self-paced - concurrent enrolment.</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={260}>
          <div style={{ marginTop: '128px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '32px' }}>The Programme at a Glance</div>
            {GLANCE.map(([k, v], i, arr) => (
              <div key={k} style={{ display: 'grid', gridTemplateColumns: '3fr 9fr', gap: '32px', padding: '20px 0', borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)', borderBottom: i === arr.length - 1 ? '1px solid var(--hairline-strong)' : 'none', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--silk-500)' }}>{k}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', color: 'var(--silk-200)', lineHeight: 1.6 }}>{v}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={300}>
          <div style={{ marginTop: '128px' }}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '40px' }}>How It Works</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
              {[['01', 'Enrolment', 'Student enrols alongside their current school programme.'], ['02', 'Credit Transfer', 'Existing academic credits mapped to the diploma framework.'], ['03', 'Course Completion', 'Required US courses completed via online platform.'], ['04', 'Diploma Awarded', 'US High School Diploma conferred.']].map(([n, name, desc], i) => (
                <div key={n} style={{ padding: '36px 24px', borderRight: i === 3 ? 'none' : '1px solid var(--hairline)' }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', color: 'var(--brass-400)', marginBottom: '16px' }}>STEP {n}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '26px', color: 'var(--silk-100)', letterSpacing: '-0.015em', lineHeight: 1.1, marginBottom: '14px' }}>{name}</div>
                  <p style={{ fontFamily: 'var(--font-sans)', fontSize: '12.5px', lineHeight: 1.65, color: 'var(--silk-400)', margin: 0 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <div style={{ marginTop: '64px' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Begin the Diploma Pathway</Button>
        </div>
      </div>
    </section>
  );
}

function ProgrammeIII({ onBriefing }: { onBriefing?: () => void }) {
  return (
    <section id="programme-iii" style={{ background: '#111', padding: '160px 48px', borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '32px' }}>Programme III · MMXXIV · Medical</div></Reveal>
        <Reveal delay={80}><h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0, maxWidth: '14ch' }}>Become a doctor.<br />Build a global future.</h2></Reveal>
        <Reveal delay={120}><p style={{ marginTop: '48px', fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '64ch' }}>
          For decades, aspiring doctors in India have faced a difficult reality - limited seats, rising costs, intense competition. Europe has emerged as a strong destination for high-quality, globally-aligned medical education with academic rigour, early clinical exposure, and international standards.
        </p></Reveal>
        <Reveal delay={200}>
          <div style={{ marginTop: '128px', textAlign: 'center', padding: '96px 32px', borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '24px' }}>The Headline Number</div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(64px, 9vw, 152px)', lineHeight: 0.95, color: 'var(--silk-100)', letterSpacing: '-0.03em' }}>
              MBBS in Europe<br />under <span style={{ color: 'var(--brass-400)' }}>₹75 Lakhs<sup style={{ fontSize: '0.4em', color: 'var(--silk-500)' }}>‡</sup></span>.
            </div>
            <p style={{ marginTop: '40px', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: 1.7, color: 'var(--silk-400)', maxWidth: '52ch', margin: '40px auto 0' }}>
              Estimated total investment: <span style={{ color: 'var(--silk-200)' }}>₹50–75 Lakhs</span> - including tuition, accommodation, and bridge programme.
            </p>
            <div style={{ marginTop: '24px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.18em', color: 'var(--silk-500)', textTransform: 'uppercase' }}>‡ Costs vary by country, university, exchange rates, and lifestyle</div>
          </div>
        </Reveal>
        <div style={{ marginTop: '128px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px' }}>
          <Reveal delay={240}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '24px' }}>Why Europe</div>
            {['Globally-recognised medical degrees.', 'English-medium programmes across leading universities.', 'Strong clinical exposure in modern hospitals.', 'Safe, student-friendly environments.', 'Access to diverse healthcare systems across countries.'].map((t, i, arr) => (
              <div key={t} style={{ padding: '18px 0', borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)', borderBottom: i === arr.length - 1 ? '1px solid var(--hairline-strong)' : 'none', fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--silk-200)', lineHeight: 1.65 }}>{t}</div>
            ))}
          </Reveal>
          <Reveal delay={280}>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', fontWeight: 500, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--brass-400)', marginBottom: '24px' }}>What Sets These Programmes Apart</div>
            {[['I', 'NMC-aligned universities - eligibility for Indian licensing.'], ['II', 'English-medium instruction.'], ['III', 'Hands-on clinical exposure from early years.'], ['IV', 'Modern infrastructure and global curriculum.'], ['V', 'Student-support systems for a smooth transition.']].map(([rn, t], i, arr) => (
              <div key={rn} style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: '20px', padding: '18px 0', borderTop: i === 0 ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)', borderBottom: i === arr.length - 1 ? '1px solid var(--hairline-strong)' : 'none', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: '20px', color: 'var(--brass-400)' }}>{rn}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--silk-200)', lineHeight: 1.65 }}>{t}</span>
              </div>
            ))}
          </Reveal>
        </div>
        <div style={{ marginTop: '64px' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Begin Medical Pathway Counselling</Button>
        </div>
      </div>
    </section>
  );
}

function ProgrammeIV({ onBriefing }: { onBriefing?: () => void }) {
  return (
    <section id="programme-iv" style={{ background: 'var(--obsidian-1000)', padding: '160px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '32px' }}>Programme IV · MMXXV · Founders</div></Reveal>
        <Reveal delay={80}><h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: 0, maxWidth: '14ch' }}>Four years.<br />Five countries.<br />One venture.</h2></Reveal>
        <Reveal delay={120}><p style={{ marginTop: '48px', fontFamily: 'var(--font-sans)', fontSize: '15.5px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '64ch' }}>
          The Global Founders Programme is a four-year undergraduate experience built around launching a venture. Students spend each year in a different country, building the international network, regulatory understanding, and operational experience that a single-country education cannot provide.
        </p></Reveal>
        <Reveal delay={200}>
          <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, borderTop: '1px solid var(--hairline-strong)', borderBottom: '1px solid var(--hairline-strong)' }}>
            {[['Year 1', 'India', 'Foundation & domestic market orientation.'], ['Year 2', 'Singapore / UK', 'Finance, global operations, regulatory exposure.'], ['Year 3', 'USA', 'Venture building, fundraising, and ecosystem immersion.'], ['Year 4', 'Choice', 'Thesis venture, global launch, or acquisition track.']].map(([period, place, desc], i) => (
              <div key={period} style={{ padding: '48px 32px', borderRight: i === 3 ? 'none' : '1px solid var(--hairline)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--brass-400)', textTransform: 'uppercase', marginBottom: '16px' }}>{period}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '40px', color: 'var(--silk-100)', letterSpacing: '-0.02em', lineHeight: 1.05, marginBottom: '20px' }}>{place}.</div>
                <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.7, color: 'var(--silk-400)', margin: 0 }}>{desc}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <div style={{ marginTop: '64px' }}>
          <Button variant="primary" size="lg" onClick={onBriefing}>Apply to the Founders Programme</Button>
        </div>
      </div>
    </section>
  );
}

export function EDProgrammesIntro() {
  return (
    <section id="programmes" style={{ background: 'var(--obsidian-1000)', padding: '160px 48px 96px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <Reveal><SectionMarker>§ 02 · The Programmes</SectionMarker></Reveal>
        <Reveal delay={120}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: 'clamp(56px, 7vw, 112px)', lineHeight: 0.95, letterSpacing: '-0.03em', color: 'var(--silk-100)', margin: '64px auto 0', textAlign: 'center', maxWidth: '14ch' }}>
            Four programmes.<br />Each one a specific bet.
          </h2>
        </Reveal>
        <div style={{ marginTop: '96px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          {PROGRAMMES.map((p, i) => (<Reveal key={p.rn} delay={i * 100}><ProgrammeCard p={p} /></Reveal>))}
        </div>
      </div>
    </section>
  );
}

export { ProgrammeI, ProgrammeII, ProgrammeIII, ProgrammeIV };
