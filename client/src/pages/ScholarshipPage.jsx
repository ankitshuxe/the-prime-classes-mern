import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle, Trophy } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import Accordion from '../components/Accordion';

export default function ScholarshipPage() {
  const { data } = useSiteData();
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    currentClass: '',
    targetExam: '',
    schoolName: '',
    mode: 'Offline Gwalior Campus',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const faqs = (data?.faqs || []).filter((f) => f.language === 'hi' && f.page === 'scholarship').concat(
    (data?.faqs || []).filter((f) => f.language === 'en').slice(0, 3)
  );

  const update = (k) => (e) => setForm((prev) => ({ ...prev, [k]: e.target.value }));

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch('/api/scholarships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type: 'regular', consent: true }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Registration failed');
      setStatus({
        type: 'success',
        text: `Scholarship Enquiry Submitted! Your Reference ID is ${json.registration.registrationId}. Saved in ${json.storedIn}.`,
      });
      setForm({
        studentName: '',
        parentName: '',
        phone: '',
        currentClass: '',
        targetExam: '',
        schoolName: '',
        mode: 'Offline Gwalior Campus',
        message: '',
      });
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
            "url('https://plus.unsplash.com/premium_photo-1664372145541-4556b409492e?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Scholarship Registration</span>
          </div>
          <span className="tag tag-urgent" style={{ marginBottom: '0.85rem' }}>
            LIMITED 100 SEATS • MEGA TEST LIVE
          </span>
          <h1>
            Scholarship <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Registration</span> &amp; Fee Waivers
          </h1>
          <p>
            Up to 100% tuition fee waiver through our Mega Scholarship Test 2027 (17 Jan 2027) plus
            5%–20% Defence Family Quota scholarships for Serving &amp; Ex-Servicemen wards.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.5rem' }}>
            <Link to="/mega-scholarship-test-2027" className="btn btn-gold btn-lg">
              <span>Register for Mega Scholarship Test →</span>
            </Link>
            <a href="#normal-scholarship-form" className="btn btn-outline-light btn-lg">
              Regular Scholarship Form
            </a>
          </div>
        </div>
      </section>

      {/* Comparison: Mega vs Regular Scholarship */}
      <section className="section">
        <div className="container grid-2" style={{ gap: '1.75rem' }}>
          <div className="card" style={{ background: 'var(--navy-900)', color: '#fff', borderColor: 'var(--gold-500)' }}>
            <span className="tag tag-urgent" style={{ marginBottom: '0.75rem' }}>Featured Event</span>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem' }}>Mega Scholarship Test 2027</h2>
            <p style={{ color: 'rgba(235,242,252,0.85)', fontSize: '0.92rem' }}>
              Class 1st to 9th · Sunday, 17 January 2027 · Offline Written Test (50 Marks, NO OMR) · Only 100 Seats.
            </p>
            <ul className="check-list" style={{ color: 'rgba(235,242,252,0.9)' }}>
              <li><CheckCircle2 size={17} style={{ color: 'var(--gold-400)' }} /><span>Rank 1–5: 100% Tuition Waiver + Trophy (1–3) &amp; Gift Kit</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--gold-400)' }} /><span>Rank 6–10: 75% | Rank 11–25: 50% | Rank 26–50: 30%</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--gold-400)' }} /><span>New Batch Starts: 22 January 2027</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--gold-400)' }} /><span>Helpline: 7389104248</span></li>
            </ul>
            <Link to="/mega-scholarship-test-2027" className="btn btn-gold">
              <span>View Full Mega Test Details</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="card">
            <span className="tag tag-teal" style={{ marginBottom: '0.75rem' }}>Open Year-Round</span>
            <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.5rem', color: 'var(--navy-950)' }}>Regular / Defence Quota Scholarship</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem' }}>
              For families joining anytime during the academic year — merit evaluation test and special
              Defence / Ex-Servicemen quota benefits.
            </p>
            <ul className="check-list">
              <li><CheckCircle2 size={17} style={{ color: 'var(--teal-600)' }} /><span>Defence Family Scholarship: 5% to 20% upon verification</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--teal-600)' }} /><span>Flexible campus evaluation slot (Tue–Sun, 10 AM – 7 PM)</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--teal-600)' }} /><span>Available for both Offline Gwalior &amp; Online App Batches</span></li>
              <li><CheckCircle2 size={17} style={{ color: 'var(--teal-600)' }} /><span>Direct WhatsApp &amp; phone counselling confirmation</span></li>
            </ul>
            <a href="#normal-scholarship-form" className="btn btn-navy">
              Fill Regular Enquiry Below ↓
            </a>
          </div>
        </div>
      </section>

      {/* Regular Scholarship Enquiry Form */}
      <section className="section section-alt" id="normal-scholarship-form">
        <div className="container" style={{ maxWidth: '820px' }}>
          <div className="card" style={{ padding: 'clamp(1.5rem, 1.2rem + 1.5vw, 2.5rem)' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
              <span className="kicker">
                <Trophy size={14} aria-hidden="true" />
                Regular Scholarship Enquiry
              </span>
              <h2 className="section-title" style={{ fontSize: '1.9rem' }}>Apply for Scholarship Evaluation</h2>
              <p className="section-subtitle" style={{ marginInline: 'auto' }}>
                Fill in the student details below. Our admissions desk will confirm your scholarship test date.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="form-grid" aria-label="Regular Scholarship Enquiry Form">
              <div className="field">
                <label htmlFor="ns-student">Student Name *</label>
                <input id="ns-student" name="studentName" type="text" required value={form.studentName} onChange={update('studentName')} placeholder="Enter student full name" />
              </div>
              <div className="field">
                <label htmlFor="ns-parent">Parent / Guardian Name *</label>
                <input id="ns-parent" name="parentName" type="text" required value={form.parentName} onChange={update('parentName')} placeholder="Enter parent full name" />
              </div>
              <div className="field">
                <label htmlFor="ns-phone">Mobile Number (10 Digits) *</label>
                <input id="ns-phone" name="phone" type="tel" required pattern="[0-9+\s\-]{10,15}" value={form.phone} onChange={update('phone')} placeholder="e.g. 9876543210" />
              </div>
              <div className="field">
                <label htmlFor="ns-class">Current Class *</label>
                <select id="ns-class" name="currentClass" required value={form.currentClass} onChange={update('currentClass')}>
                  <option value="">Select Class</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                    <option key={n} value={`Class ${n}`}>Class {n}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="ns-exam">Target Exam *</label>
                <select id="ns-exam" name="targetExam" required value={form.targetExam} onChange={update('targetExam')}>
                  <option value="">Select Target Exam</option>
                  <option value="Sainik School">Sainik School</option>
                  <option value="RMS">RMS</option>
                  <option value="RIMC">RIMC</option>
                  <option value="Navodaya">Navodaya</option>
                  <option value="Foundation">Foundation</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ns-school">Current School &amp; City *</label>
                <input id="ns-school" name="schoolCity" type="text" required value={form.schoolName} onChange={update('schoolName')} placeholder="School name, City" />
              </div>
              <div className="field">
                <label htmlFor="ns-mode">Preferred Mode</label>
                <select id="ns-mode" name="mode" value={form.mode} onChange={update('mode')}>
                  <option value="Offline Gwalior Campus">Offline Gwalior Campus</option>
                  <option value="Online Live Classes">Online Live Classes</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ns-msg">Message (Optional)</label>
                <input id="ns-msg" name="message" type="text" value={form.message} onChange={update('message')} placeholder="Any question or preferred day" />
              </div>

              {status && (
                <div className={`full status-box ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={20} style={{ flexShrink: 0 }} />}
                  <span>{status.text}</span>
                </div>
              )}

              <div className="full" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '0.4rem' }}>
                <button id="ns-submit-btn" type="submit" className="btn btn-gold btn-lg" disabled={submitting}>
                  {submitting ? 'Submitting...' : 'Submit Scholarship Enquiry →'}
                </button>
                <a href="https://wa.me/918982376216" target="_blank" rel="noreferrer" className="btn btn-emerald btn-lg">
                  <MessageCircle size={18} />
                  <span>WhatsApp: 89823 76216</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '820px' }}>
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Scholarship FAQs</h2>
          <Accordion items={faqs} />
        </div>
      </section>
    </>
  );
}
