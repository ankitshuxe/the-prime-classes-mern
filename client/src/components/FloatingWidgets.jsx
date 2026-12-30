import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MessageCircle, Send, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function FloatingWidgets() {
  const { data } = useSiteData();
  const slides = data?.highlightSlides || [];
  const [dismissed, setDismissed] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [slidePaused, setSlidePaused] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const fabRef = useRef(null);

  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [chatAck, setChatAck] = useState(false);
  const [chatStatus, setChatStatus] = useState(null);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!slides.length || dismissed || slidePaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [slides.length, dismissed, slidePaused]);

  useEffect(() => {
    if (!chatOpen) return;
    function onKey(e) {
      if (e.key === 'Escape') {
        setChatOpen(false);
        fabRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [chatOpen]);

  const active = slides[slideIdx];

  async function submitChat(e) {
    e.preventDefault();
    setChatStatus(null);
    if (!chatAck) {
      setChatStatus({ type: 'error', text: 'Please confirm that we may use your contact details to respond.' });
      return;
    }
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'chat',
          phone,
          message: note || 'Callback request via website chat widget',
          enquiryAck: chatAck,
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Submission failed');
      setChatStatus({ type: 'success', text: `Saved (${json.enquiry.referenceId})! Our desk will call you shortly.` });
      setPhone('');
      setNote('');
    } catch (err) {
      setChatStatus({ type: 'error', text: err.message });
    }
  }

  return (
    <>
      {/* Dismissible Scholarship Student Highlights Card (mirrors #tpc-mt-card) */}
      {!dismissed && pastHero && active && (
        <aside
          className="floating-highlight"
          aria-label="Scholarship Student Highlights"
          onMouseEnter={() => setSlidePaused(true)}
          onMouseLeave={() => setSlidePaused(false)}
          onFocus={() => setSlidePaused(true)}
          onBlur={() => setSlidePaused(false)}
        >
          <button
            type="button"
            className="fh-close"
            aria-label="Dismiss notification"
            onClick={() => setDismissed(true)}
          >
            <X size={14} aria-hidden="true" />
          </button>
          <span className="tag tag-gold" style={{ marginBottom: '0.55rem' }}>
            {active.badge}
          </span>
          <div className="fh-top">
            <img src={active.image} alt={active.name} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 800, fontSize: '0.86rem', color: 'var(--navy-950)' }}>
                {active.name}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--teal-600)', fontWeight: 700 }}>
                {active.rank}
              </div>
            </div>
          </div>
          <p className="hindi-text" style={{ margin: '0.6rem 0 0.25rem', fontSize: '0.84rem', fontWeight: 700, lineHeight: 1.4 }}>
            {active.titleHi}
          </p>
          <p style={{ margin: '0 0 0.65rem', fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{active.sub}</p>
          <Link to={active.href} className="btn btn-navy btn-sm" style={{ width: '100%' }}>
            {active.cta}
          </Link>
          <div className="fh-dots" role="tablist" aria-label="Highlight slides">
            {slides.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={i === slideIdx}
                aria-label={`Slide ${i + 1}: ${s.name}`}
                className={`fh-dot ${i === slideIdx ? 'active' : ''}`}
                onClick={() => setSlideIdx(i)}
              />
            ))}
          </div>
        </aside>
      )}

      {/* Quick Enquiry / WhatsApp Support Drawer */}
      {chatOpen && (
        <div
          id="quick-chat-dialog"
          className="card"
          role="dialog"
          aria-label="Quick help and enquiry"
          style={{
            position: 'fixed',
            right: '1.15rem',
            bottom: '5rem',
            zIndex: 860,
            width: 'min(340px, calc(100vw - 2rem))',
            padding: 0,
            overflow: 'hidden',
          }}
        >
          <div className="dialog-head" style={{ background: 'var(--emerald-700)' }}>
            <div>
              <h2 style={{ fontSize: '0.96rem', margin: 0 }}>How can I help you?</h2>
              <div style={{ fontSize: '0.73rem', opacity: 0.9 }}>Admissions Desk · Tue–Sun 10 AM–7 PM</div>
            </div>
            <button type="button" className="dialog-close" aria-label="Close chat panel" onClick={() => setChatOpen(false)}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
          <div style={{ padding: '1rem' }}>
            <form onSubmit={submitChat} style={{ display: 'grid', gap: '0.75rem' }}>
              <div className="field">
                <label htmlFor="chat-phone">Mobile / WhatsApp Number *</label>
                <input
                  id="chat-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                />
              </div>
              <div className="field">
                <label htmlFor="chat-msg">Your Question</label>
                <input
                  id="chat-msg"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Sainik School Class 6 fee"
                />
              </div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={chatAck}
                  onChange={(e) => setChatAck(e.target.checked)}
                />
                <span style={{ fontSize: '0.76rem' }}>
                  Please confirm that we may use your contact details to respond to your enquiry before submitting.
                </span>
              </label>
              {chatStatus && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`status-box ${chatStatus.type}`}
                  style={{ fontSize: '0.8rem', padding: '0.65rem 0.85rem' }}
                >
                  {chatStatus.type === 'success' && <CheckCircle2 size={16} style={{ flexShrink: 0 }} />}
                  <span>{chatStatus.text}</span>
                </div>
              )}
              <button type="submit" className="btn btn-navy btn-sm">
                <Send size={14} aria-hidden="true" />
                <span>Request Callback</span>
              </button>
              <a
                href="https://wa.me/918982376216?text=Hello!%20I%20have%20an%20enquiry%20about%20The%20Prime%20Classes."
                target="_blank"
                rel="noreferrer"
                className="btn btn-emerald btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>Open WhatsApp (+91 8982376216)</span>
              </a>
            </form>
          </div>
        </div>
      )}

      <button
        ref={fabRef}
        type="button"
        className="floating-chat-fab"
        aria-expanded={chatOpen}
        aria-controls="quick-chat-dialog"
        onClick={() => setChatOpen((v) => !v)}
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>How can I help you?</span>
      </button>
    </>
  );
}
