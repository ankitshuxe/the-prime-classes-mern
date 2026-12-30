import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function ContactPage() {
  const { data } = useSiteData();
  const meta = data?.meta;
  const [form, setForm] = useState({
    studentName: '',
    phone: '',
    email: '',
    address: '',
    subject: '',
    message: '',
    enquiryAck: false,
    commsConsent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const update = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((p) => ({ ...p, [k]: val }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus(null);
    if (!form.enquiryAck) {
      setStatus({ type: 'error', text: 'Please confirm that we may use your submitted contact details to respond.' });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'contact' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not send enquiry');
      setStatus({
        type: 'success',
        text: `Enquiry received! Reference ID: ${json.enquiry.referenceId}. Stored in ${json.storedIn}.`,
      });
      setForm({ studentName: '', phone: '', email: '', address: '', subject: '', message: '', enquiryAck: false, commsConsent: false });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section
        className="page-hero"
        style={{
          '--page-hero-bg':
            "url('https://plus.unsplash.com/premium_photo-1691962725045-57ff9e77f0bd?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Contact Us</span>
          </div>
          <h1>Contact <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>The Prime Classes</span></h1>
          <p>Visit our Gwalior campus, call our admissions desk, or send us your question directly below.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="card">
              <span className="kicker">Gwalior Campus &amp; Support</span>
              <h2 style={{ margin: '0 0 1rem', fontSize: '1.45rem' }}>Admissions Desk Details</h2>
              <div style={{ display: 'grid', gap: '0.9rem', fontSize: '0.93rem' }}>
                <div style={{ display: 'flex', gap: '0.7rem' }}>
                  <MapPin size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong>Campus Address</strong>
                    <div style={{ color: 'var(--ink-secondary)' }}>{meta?.address}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.7rem' }}>
                  <Phone size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong>Phone</strong>
                    <div><a href="tel:+919009897972">{meta?.phone || '+91 9009897972'}</a> · Secondary: {meta?.secondaryPhone || '+91 9993096871'}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.7rem' }}>
                  <MessageCircle size={18} style={{ color: 'var(--emerald-700)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong>WhatsApp</strong>
                    <div><a href="https://wa.me/918982376216" target="_blank" rel="noreferrer">{meta?.whatsapp || '+91 8982376216'}</a> (Mega Test Helpline: {meta?.megaTestHelpline || '7389104248'})</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.7rem' }}>
                  <Mail size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong>Email</strong>
                    <div><a href="mailto:contact@theprimeclasses.com">{meta?.email || 'contact@theprimeclasses.com'}</a></div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '0.7rem' }}>
                  <Clock size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 3 }} />
                  <div>
                    <strong>Hours</strong>
                    <div style={{ color: 'var(--ink-secondary)' }}>{meta?.hours}</div>
                  </div>
                </div>
              </div>
              <a href={meta?.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline-navy btn-sm" style={{ marginTop: '1.25rem' }}>
                Get directions on Google Maps →
              </a>
            </div>
            <img
              src="/images/faq-campus-building.jpg"
              alt="The Prime Classes Campus Exterior"
              style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover', borderRadius: 'var(--r-lg)', boxShadow: 'var(--shadow-sm)' }}
            />
          </div>

          <div className="card" style={{ padding: 'clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)' }}>
            <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.5rem', color: 'var(--navy-950)' }}>Send an Admission Enquiry</h2>
            <p style={{ margin: '0 0 1.4rem', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
              Our team responds promptly during working hours (Tue–Sun, 10 AM – 7 PM).
            </p>
            <form onSubmit={handleSubmit} className="form-grid" aria-label="Contact Us Form">
              <div className="field">
                <label htmlFor="pc-name">Your Name *</label>
                <input id="pc-name" name="Name" required value={form.studentName} onChange={update('studentName')} placeholder="Enter student or parent name" />
              </div>
              <div className="field">
                <label htmlFor="pc-phone">Phone Number *</label>
                <input id="pc-phone" name="PhoneNo" type="tel" required value={form.phone} onChange={update('phone')} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="field">
                <label htmlFor="pc-email">Email Address *</label>
                <input id="pc-email" name="Email" type="email" required value={form.email} onChange={update('email')} placeholder="you@example.com" />
              </div>
              <div className="field">
                <label htmlFor="pc-address">City / Address *</label>
                <input id="pc-address" name="Address" required value={form.address} onChange={update('address')} placeholder="City / residential locality" />
              </div>
              <div className="field full">
                <label htmlFor="pc-subject">Subject / Course of Interest</label>
                <input id="pc-subject" name="Yoursubject" value={form.subject} onChange={update('subject')} placeholder="e.g. Sainik School / RMS / RIMC / Navodaya Class 6 or 9" />
              </div>
              <div className="field full">
                <label htmlFor="pc-message">Message</label>
                <textarea id="pc-message" name="your-message" value={form.message} onChange={update('message')} placeholder="Share student's current class, target exam, or your enquiry..." />
              </div>
              <div className="full" style={{ display: 'grid', gap: '0.65rem' }}>
                <label className="checkbox-row">
                  <input type="checkbox" name="enquiry-acknowledgement" checked={form.enquiryAck} onChange={update('enquiryAck')} required />
                  <span>
                    <strong>I agree that The Prime Classes may use my submitted contact details to respond to my enquiry. *</strong>
                    <br />
                    <small style={{ color: 'var(--ink-muted)' }}>Mandatory: Required to enable our team to contact you regarding this enquiry.</small>
                  </span>
                </label>
                <label className="checkbox-row">
                  <input type="checkbox" name="acceptance-consent" checked={form.commsConsent} onChange={update('commsConsent')} />
                  <span>
                    I would like to receive communication via SMS, Email, OBD, Google RCS and WhatsApp for services, offers and updates.{' '}
                    <Link to="/privacy-policy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>
                  </span>
                </label>
              </div>
              {status && (
                <div className={`full status-box ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={18} style={{ flexShrink: 0 }} />}
                  <span>{status.text}</span>
                </div>
              )}
              <div className="full">
                <button type="submit" className="btn btn-gold btn-lg" disabled={submitting}>
                  {submitting ? 'Sending...' : 'Send Enquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
