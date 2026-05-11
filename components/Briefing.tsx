'use client';
import { useEffect, useState } from 'react';
import { Button } from './primitives/Button';
import { Eyebrow } from './primitives/Eyebrow';

const JURISDICTIONS = ['India', 'United Arab Emirates', 'United Kingdom', 'Singapore', 'United States', 'Multi-jurisdiction'];
const DIVISIONS = ['Real Estate', 'Wealth Clinic', 'Education', 'Multiple'];
const BRACKETS = ['Below $1M', '$1M – $10M', '$10M – $50M', '$50M+'];
const STAGES = ['Building', 'Consolidation', 'Preservation', 'Transfer', 'Diversion', 'N/A - Education'];

function Field({
  label, name, type = 'text', value, onChange, options, placeholder, focus, setFocus,
}: {
  label: string; name: string; type?: string; value: string;
  onChange: (v: string) => void; options?: string[]; placeholder?: string;
  focus: string | null; setFocus: (v: string | null) => void;
}) {
  const focused = focus === name;
  return (
    <div>
      <label style={{
        fontFamily: 'var(--font-sans)', fontSize: '9.5px', fontWeight: 500,
        letterSpacing: '0.22em', textTransform: 'uppercase',
        color: focused ? 'var(--brass-400)' : 'var(--silk-500)',
        marginBottom: '12px', display: 'block',
        transition: 'color 180ms var(--ease-out-cinema)',
      }}>{label}</label>
      {options ? (
        <select value={value} onChange={e => onChange(e.target.value)}
          onFocus={() => setFocus(name)} onBlur={() => setFocus(null)}
          style={{
            background: 'transparent', border: 'none',
            borderBottom: focused ? '1px solid var(--brass-400)' : '1px solid var(--silk-600)',
            color: value ? 'var(--silk-100)' : 'var(--silk-500)',
            fontFamily: 'var(--font-sans)', fontSize: '15px',
            padding: '12px 0', outline: 'none', width: '100%',
            transition: 'border-color 180ms var(--ease-out-cinema)',
            appearance: 'none', cursor: 'pointer', borderRadius: 0,
            backgroundImage: 'linear-gradient(45deg, transparent 50%, var(--silk-400) 50%), linear-gradient(135deg, var(--silk-400) 50%, transparent 50%)',
            backgroundPosition: 'calc(100% - 14px) center, calc(100% - 9px) center',
            backgroundSize: '5px 5px', backgroundRepeat: 'no-repeat',
          }}>
          <option value="" style={{ background: 'var(--obsidian-700)', color: 'var(--silk-500)' }}>{placeholder || 'Select…'}</option>
          {options.map(o => <option key={o} value={o} style={{ background: 'var(--obsidian-700)', color: 'var(--silk-100)' }}>{o}</option>)}
        </select>
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          onFocus={() => setFocus(name)} onBlur={() => setFocus(null)}
          placeholder={placeholder}
          style={{
            background: 'transparent', border: 'none',
            borderBottom: focused ? '1px solid var(--brass-400)' : '1px solid var(--silk-600)',
            color: 'var(--silk-100)', fontFamily: 'var(--font-sans)', fontSize: '15px',
            padding: '12px 0', outline: 'none', width: '100%',
            transition: 'border-color 180ms var(--ease-out-cinema)', borderRadius: 0,
          }} />
      )}
    </div>
  );
}

export function BriefingFormCard({ defaultDivision = '', compact = false }: { defaultDivision?: string; compact?: boolean }) {
  const [vals, setVals] = useState({ name: '', email: '', jurisdiction: '', division: defaultDivision, bracket: '', stage: '' });
  const [focus, setFocus] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const set = (k: string) => (v: string) => setVals(prev => ({ ...prev, [k]: v }));
  const showWealthFields = vals.division && vals.division !== 'Education';

  const card: React.CSSProperties = {
    background: 'var(--obsidian-700)', borderRadius: '2px',
    boxShadow: 'var(--shadow-inset-hairline), var(--shadow-3)',
    padding: compact ? '40px' : '56px',
    display: 'flex', flexDirection: 'column', gap: '32px',
  };

  if (submitted) {
    return (
      <div style={card}>
        <Eyebrow>Received · Ref. 48-3K-MMXXVI</Eyebrow>
        <h3 style={{
          fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '40px',
          lineHeight: 1.1, color: 'var(--silk-100)', margin: 0, letterSpacing: '-0.02em',
        }}>The briefing is being prepared.</h3>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--silk-300)', lineHeight: 1.7, margin: 0, maxWidth: '46ch' }}>
          A senior partner will write to {vals.email || 'you'} within 48 hours with the relevant division's prospectus and an in-person calendar.
        </p>
        <div>
          <Button variant="ghost" onClick={() => { setSubmitted(false); setVals({ name: '', email: '', jurisdiction: '', division: defaultDivision, bracket: '', stage: '' }); }}>
            Begin a new briefing
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form style={card} onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
      <Field label="Full Name" name="name" value={vals.name} onChange={set('name')} placeholder="A. Vasudev" focus={focus} setFocus={setFocus} />
      <Field label="Business Email" name="email" type="email" value={vals.email} onChange={set('email')} placeholder="ascendant@office.in" focus={focus} setFocus={setFocus} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        <Field label="Jurisdiction of Interest" name="jurisdiction" options={JURISDICTIONS} value={vals.jurisdiction} onChange={set('jurisdiction')} focus={focus} setFocus={setFocus} />
        <Field label="Division of Interest" name="division" options={DIVISIONS} value={vals.division} onChange={set('division')} focus={focus} setFocus={setFocus} />
      </div>
      {showWealthFields && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', animation: 'asc-fade-in 320ms var(--ease-out-cinema)' }}>
          <Field label="Investment Bracket" name="bracket" options={BRACKETS} value={vals.bracket} onChange={set('bracket')} focus={focus} setFocus={setFocus} />
          <Field label="Stage of Interest" name="stage" options={STAGES} value={vals.stage} onChange={set('stage')} focus={focus} setFocus={setFocus} />
        </div>
      )}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '16px', flexWrap: 'wrap', gap: '20px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: 'var(--silk-500)', letterSpacing: '0.22em' }}>ENCRYPTED · NEVER SHARED</span>
        <Button variant="primary" type="submit">Submit</Button>
      </div>
    </form>
  );
}

export function BriefingSection({ defaultDivision = '', headline = 'Request a / Private Briefing.', dek }: {
  defaultDivision?: string; headline?: string; dek?: string;
}) {
  const parts = headline.split('/');
  const a = parts[0] || '';
  const b = parts[1] || '';
  return (
    <section id="briefing" style={{ background: 'var(--obsidian-1000)', padding: '128px 48px', borderTop: '1px solid var(--hairline)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'grid', gridTemplateColumns: '5fr 7fr', gap: '96px' }}>
        <div>
          <Eyebrow>Briefing · By Invitation</Eyebrow>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '64px',
            lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)', margin: '24px 0 32px',
          }}>{a}<br />{b}</h2>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: 1.75, color: 'var(--silk-300)', maxWidth: '42ch' }}>
            {dek || "One of our senior partners will respond within 48 hours with the relevant division’s prospectus and a calendar of in-person briefings in your jurisdiction."}
          </p>
          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[['01', 'Confidential by default.'], ['02', 'Division prospectus included.'], ['03', 'No mailing list. No follow-up unless requested.']].map(([n, t]) => (
              <div key={n} style={{ display: 'flex', gap: '20px', alignItems: 'baseline' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--brass-400)', letterSpacing: '0.18em' }}>{n}</span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '13.5px', color: 'var(--silk-300)' }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
        <BriefingFormCard defaultDivision={defaultDivision} />
      </div>
    </section>
  );
}

export function BriefingModal({ open, onClose, defaultDivision = '' }: { open: boolean; onClose: () => void; defaultDivision?: string }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 200,
      background: 'rgba(10,11,13,0.78)', backdropFilter: 'blur(12px) saturate(1.1)',
      WebkitBackdropFilter: 'blur(12px) saturate(1.1)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px',
      animation: 'asc-fade-in 320ms var(--ease-out-cinema)',
    }} onClick={onClose}>
      <div style={{
        position: 'relative', width: '100%', maxWidth: '880px', maxHeight: '90vh', overflowY: 'auto',
        display: 'grid', gridTemplateColumns: '5fr 7fr',
        background: 'var(--obsidian-900)', boxShadow: 'var(--shadow-inset-hairline), var(--shadow-4)',
        border: '1px solid var(--hairline)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ padding: '56px 48px', borderRight: '1px solid var(--hairline)' }}>
          <Eyebrow>Briefing · By Invitation</Eyebrow>
          <h3 style={{
            fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '40px',
            lineHeight: 1.05, letterSpacing: '-0.02em', color: 'var(--silk-100)', margin: '24px 0 24px',
          }}>Request a<br />Private Briefing.</h3>
          <p style={{ fontFamily: 'var(--font-sans)', fontSize: '13px', lineHeight: 1.7, color: 'var(--silk-300)', maxWidth: '32ch' }}>
            One of our senior partners will respond within 48 hours. Confidential by default. No mailing list.
          </p>
          <div style={{ marginTop: '32px', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.22em', color: 'var(--silk-500)' }}>
            REF · MMXXVI
          </div>
        </div>
        <div style={{ position: 'relative' }}>
          <button onClick={onClose} aria-label="Close" style={{
            position: 'absolute', top: 20, right: 20, width: 40, height: 40,
            background: 'transparent', border: '1px solid var(--silk-600)', color: 'var(--silk-300)',
            fontSize: 18, cursor: 'pointer', borderRadius: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 180ms var(--ease-out-cinema)',
          }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--brass-400)'; (e.currentTarget as HTMLElement).style.color = 'var(--brass-400)'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--silk-600)'; (e.currentTarget as HTMLElement).style.color = 'var(--silk-300)'; }}
          >×</button>
          <div style={{ padding: '32px' }}>
            <BriefingFormCard defaultDivision={defaultDivision} compact />
          </div>
        </div>
      </div>
    </div>
  );
}
