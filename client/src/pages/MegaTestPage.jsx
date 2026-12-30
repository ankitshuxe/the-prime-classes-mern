import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Globe, MessageCircle, Phone } from 'lucide-react';
import Accordion from '../components/Accordion';

const DEADLINE = new Date('2027-01-15T19:00:00+05:30').getTime();

function getTimeLeft() {
  const diff = Math.max(0, DEADLINE - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  };
}

export default function MegaTestPage() {
  const [lang, setLang] = useState('en');
  const [left, setLeft] = useState(getTimeLeft);
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    currentClass: '',
    schoolName: '',
    city: '',
    defenceFamily: 'No',
    preferredLanguage: 'English',
    consent: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setLeft(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  const update = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [k]: val }));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/scholarships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'mega-2027' }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not register');
      setStatus({
        type: 'success',
        text: `Seat Reserved! Registration ID: ${json.registration.registrationId}. Confirmation saved in ${json.storedIn}. Helpline: 7389104248.`,
      });
      setForm({
        studentName: '',
        parentName: '',
        phone: '',
        currentClass: '',
        schoolName: '',
        city: '',
        defenceFamily: 'No',
        preferredLanguage: 'English',
        consent: false,
      });
      setFormKey((k) => k + 1);
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  const isHi = lang === 'hi';

  const megaFaqs = [
    {
      question: isHi ? 'क्या इस परीक्षा में OMR शीट या नेगेटिव मार्किंग होगी?' : 'Is there an OMR sheet or negative marking?',
      answer: isHi ? 'नहीं! यह 50 अंकों की सरल ऑफलाइन लिखित परीक्षा (NO OMR) है और इसमें कोई नेगेटिव मार्किंग नहीं है।' : 'No! It is a straightforward 50-mark offline written test (NO OMR) with zero negative marking.',
    },
    {
      question: isHi ? 'कितनी सीटें उपलब्ध हैं?' : 'How many seats are available?',
      answer: isHi ? 'सीमित 100 सीटें केवल पहले आओ, पहले पाओ आधार पर।' : 'Only 100 seats available on a first-come, first-served basis.',
    },
    {
      question: isHi ? 'नया बैच कब शुरू होगा?' : 'When does the new batch start?',
      answer: isHi ? 'नया बैच 22 जनवरी 2027 से ग्वालियर कैंपस में प्रारंभ होगा।' : 'The new batch commences on 22 January 2027 at the Gwalior Campus.',
    },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div className="breadcrumbs" style={{ marginBottom: 0 }}>
              <Link to="/">Home</Link> <span>›</span> <Link to="/scholarship">Scholarship</Link> <span>›</span> <span>Mega Test 2027</span>
            </div>
            <div className="chart-mode-toggle" role="group" aria-label="Language switcher">
              <button type="button" className={`chart-mode-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>
                <Globe size={13} style={{ display: 'inline', marginRight: 4, verticalAlign: -2 }} />
                English
              </button>
              <button type="button" className={`chart-mode-btn hindi-text ${lang === 'hi' ? 'active' : ''}`} onClick={() => setLang('hi')}>
                हिंदी
              </button>
            </div>
          </div>

          <span className="tag tag-urgent" style={{ marginBottom: '0.75rem' }}>
            {isHi ? 'सीमित 100 सीटें · 17 जनवरी 2027' : 'LIMITED 100 SEATS · 17 JAN 2027'}
          </span>
          <h1 className={isHi ? 'hindi-text' : ''}>
            {isHi ? 'मेगा स्कॉलरशिप टेस्ट 2027 — ग्वालियर' : 'Mega Scholarship Test 2027 — Gwalior'}
          </h1>
          <p className={isHi ? 'hindi-text' : ''}>
            {isHi
              ? 'कक्षा 1st से 9th के लिए | 50 अंक ऑफलाइन लिखित परीक्षा (NO OMR) | टॉप 5 रैंकर्स को 100% ट्यूशन फीस छूट + ट्रॉफी व गिफ्ट किट!'
              : 'For Class 1st to 9th | 50 Marks Offline Written Test (NO OMR) | Top 5 Rankers receive 100% Tuition Fee Waiver + Trophy & Gift Kit!'}
          </p>

          {/* Live Countdown Timer */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }} aria-label="Registration countdown">
            {[
              [left.days, isHi ? 'दिन' : 'Days'],
              [left.hours, isHi ? 'घंटे' : 'Hours'],
              [left.minutes, isHi ? 'मिनट' : 'Mins'],
              [left.seconds, isHi ? 'सेकंड' : 'Secs'],
            ].map(([val, lbl]) => (
              <div
                key={lbl}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 'var(--r-md)',
                  padding: '0.7rem 1.05rem',
                  minWidth: '78px',
                  textAlign: 'center',
                }}
              >
                <strong style={{ display: 'block', fontSize: '1.55rem', color: 'var(--gold-400)', lineHeight: 1.05 }}>
                  {String(val).padStart(2, '0')}
                </strong>
                <span style={{ fontSize: '0.74rem', opacity: 0.85 }}>{lbl}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.5rem' }}>
            <a href="#mst-register-form" className="btn btn-gold btn-lg">
              {isHi ? 'निःशुल्क रजिस्ट्रेशन करें →' : 'Register Now (Free) →'}
            </a>
            <a href="tel:+917389104248" className="btn btn-outline-light btn-lg">
              <Phone size={17} />
              <span>7389104248</span>
            </a>
          </div>
        </div>
      </section>

      {/* Waiver & Exam Pattern Tables */}
      <section className="section">
        <div className="container grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
          <div>
            <span className="kicker">
              <Award size={14} />
              Tuition-Fee Waiver Table
            </span>
            <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
              {isHi ? 'रैंक के अनुसार स्कॉलरशिप व पुरस्कार' : 'Scholarship Slabs & Awards'}
            </h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{isHi ? 'रैंक' : 'Rank'}</th>
                    <th>{isHi ? 'ट्यूशन छूट' : 'Tuition Waiver'}</th>
                    <th>{isHi ? 'अतिरिक्त सम्मान' : 'Honours'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Rank 1–5</strong></td><td><span className="tag tag-urgent">100%</span></td><td>Trophy (1–3) + Gift Kit</td></tr>
                  <tr><td><strong>Rank 6–10</strong></td><td><strong>75%</strong></td><td>Merit Certificate</td></tr>
                  <tr><td><strong>Rank 11–25</strong></td><td><strong>50%</strong></td><td>Merit Certificate</td></tr>
                  <tr><td><strong>Rank 26–50</strong></td><td><strong>30%</strong></td><td>Participation Certificate</td></tr>
                  <tr><td><strong>All Others</strong></td><td><strong>15%</strong></td><td>Defence Quota Stackable (5–20%)</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <span className="kicker">Exam Pattern • Class 1st–9th</span>
            <h2 className="section-title" style={{ fontSize: '1.65rem' }}>
              {isHi ? 'परीक्षा पैटर्न (50 अंक, 60 मिनट)' : 'Paper Pattern (50 Marks, 60 Min)'}
            </h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>{isHi ? 'विषय' : 'Subject'}</th>
                    <th>{isHi ? 'अंक' : 'Marks'}</th>
                    <th>{isHi ? 'प्रकार' : 'Format'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Mathematics</strong></td><td>20</td><td>Offline Written (NO OMR)</td></tr>
                  <tr><td><strong>English</strong></td><td>10</td><td>Offline Written (NO OMR)</td></tr>
                  <tr><td><strong>Hindi</strong></td><td>10</td><td>Offline Written (NO OMR)</td></tr>
                  <tr><td><strong>General Knowledge</strong></td><td>10</td><td>Offline Written (NO OMR)</td></tr>
                  <tr><td><strong>Total</strong></td><td><strong>50 Marks</strong></td><td><strong>60 Min · No Negative Marking</strong></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Free Registration Form */}
      <section className="section section-alt" id="mst-register-form">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="card" style={{ padding: 'clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem)' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
              <span className="kicker">Sunday, 17 Jan 2027 · Registration Closes 15 Jan, 7 PM</span>
              <h2 className={`section-title ${isHi ? 'hindi-text' : ''}`} style={{ fontSize: '1.9rem' }}>
                {isHi ? 'मेगा स्कॉलरशिप टेस्ट रजिस्ट्रेशन फॉर्म' : 'Reserve Your Free Exam Seat'}
              </h2>
            </div>

            <form key={formKey} onSubmit={handleSubmit} className="form-grid" aria-label="Mega Scholarship Test 2027 Registration">
              <div className="field">
                <label htmlFor="ms-student">Student Name *</label>
                <input id="ms-student" required value={form.studentName} onChange={update('studentName')} placeholder="Full name of student" />
              </div>
              <div className="field">
                <label htmlFor="ms-parent">Parent / Guardian Name *</label>
                <input id="ms-parent" required value={form.parentName} onChange={update('parentName')} placeholder="Full name of parent" />
              </div>
              <div className="field">
                <label htmlFor="ms-phone">Mobile / WhatsApp Number *</label>
                <input id="ms-phone" type="tel" required pattern="[0-9+\s\-]{10,15}" value={form.phone} onChange={update('phone')} placeholder="10-digit mobile number" />
              </div>
              <div className="field">
                <label htmlFor="ms-class">Current Class *</label>
                <select id="ms-class" required value={form.currentClass} onChange={update('currentClass')}>
                  <option value="">Select Class</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <option key={n} value={`Class ${n}`}>Class {n}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="ms-school">School Name *</label>
                <input id="ms-school" required value={form.schoolName} onChange={update('schoolName')} placeholder="Current school name" />
              </div>
              <div className="field">
                <label htmlFor="ms-city">City / Area *</label>
                <input id="ms-city" required value={form.city} onChange={update('city')} placeholder="e.g. DD Nagar, Gwalior" />
              </div>
              <div className="field">
                <label htmlFor="ms-defence">Defence Family?</label>
                <select id="ms-defence" value={form.defenceFamily} onChange={update('defenceFamily')}>
                  <option value="No">No</option>
                  <option value="Yes — Serving/Ex-Servicemen (5–20% verification)">Yes — Serving/Ex-Servicemen (5–20% verification)</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ms-lang">Preferred Paper Medium</label>
                <select id="ms-lang" value={form.preferredLanguage} onChange={update('preferredLanguage')}>
                  <option value="English">English</option>
                  <option value="Hindi (हिंदी)">Hindi (हिंदी)</option>
                </select>
              </div>

              <div className="full">
                <label className="checkbox-row">
                  <input id="ms-consent" type="checkbox" required checked={form.consent} onChange={update('consent')} />
                  <span>
                    I agree to receive test confirmation and result updates on WhatsApp/call. View our{' '}
                    <Link to="/privacy-policy" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              </div>

              {status && (
                <div className={`full status-box ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={20} style={{ flexShrink: 0 }} />}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="full" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <button id="ms-submit-btn" type="submit" className="btn btn-gold btn-lg" disabled={submitting}>
                  {submitting ? 'Reserving Seat...' : 'Register Now →'}
                </button>
                <a href="https://wa.me/917389104248" target="_blank" rel="noreferrer" className="btn btn-emerald btn-lg">
                  <MessageCircle size={18} />
                  <span>WhatsApp: 73891 04248</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            {isHi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Mega Test FAQs'}
          </h2>
          <Accordion items={megaFaqs} />
        </div>
      </section>
    </>
  );
}
