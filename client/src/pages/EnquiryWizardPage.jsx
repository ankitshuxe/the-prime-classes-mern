import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const CLASSES = ['3rd', '4th', '5th', '6th', '7th', '8th', '9th', '10th'];
const EXAMS = ['Sainik School (AISSEE)', 'RMS-CET', 'RIMC Dehradun', 'Navodaya (JNVST)', 'UP Sainik School', 'NDA Foundation'];
const MODES = ['Offline (Gwalior Campus)', 'Online Classes'];
const COURSES = [
  'Not sure — suggest the right batch',
  'Pre-Foundation (Up to Class 3rd)',
  'Foundation Batch (Up to Class 4th)',
  'Target Batch (Class 5th & 6th)',
  'RIMC Batch (Class 6th, 7th & 8th)',
  'Senior Batch (Class 8th & 9th)',
  'NDA & NDA Foundation (Class 9th & 10th)',
  'Test Series',
];

export default function EnquiryWizardPage() {
  const { data } = useSiteData();
  const meta = data?.meta;

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    currentClass: '',
    targetExam: '',
    mode: '',
    course: '',
    pincode: '',
    city: '',
    parentName: '',
    studentName: '',
    phone: '',
    email: '',
  });
  const [stepError, setStepError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  async function handlePincode(pin) {
    setForm((p) => ({ ...p, pincode: pin }));
    const cleaned = pin.replace(/\D/g, '');
    if (cleaned.length === 6) {
      try {
        const res = await fetch(`/api/pincode/${cleaned}`);
        const json = await res.json();
        if (json.city) {
          setForm((p) => ({ ...p, city: json.city }));
        }
      } catch {
        /* ignore */
      }
    }
  }

  function nextFrom1() {
    if (!form.currentClass) {
      setStepError("Please select student's class.");
      return;
    }
    if (!form.targetExam) {
      setStepError('Please select a target exam.');
      return;
    }
    setStepError('');
    setStep(2);
  }

  function nextFrom2() {
    if (!form.mode) {
      setStepError('Please select Offline or Online mode.');
      return;
    }
    setStepError('');
    setStep(3);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.parentName.trim()) {
      setStepError("Please enter parent's name.");
      return;
    }
    if (!form.studentName.trim()) {
      setStepError("Please enter student's name.");
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setStepError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setStepError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, source: 'wizard', enquiryAck: true }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not submit enquiry');
      setResult(json);
    } catch (err) {
      setStepError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Admission Enquiry</span>
          </div>
          <h1>General Admission <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Enquiry</span></h1>
          <p>
            Tell us your child’s class and target exam in 3 quick steps. Our admissions desk will recommend
            the ideal batch, timings, and scholarship eligibility.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'start' }}>
          {/* Dark Direct Admissions Desk Sidebar */}
          <aside className="card" style={{ background: 'var(--navy-950)', color: '#fff', padding: '2rem', borderColor: 'var(--navy-800)' }}>
            <span className="kicker">Direct Admissions Desk</span>
            <h2 style={{ margin: '0 0 0.75rem', fontSize: '1.5rem' }}>Speak With Our Counsellors</h2>
            <p style={{ color: 'rgba(232,239,250,0.82)', fontSize: '0.92rem' }}>
              Get clear guidance on Sainik School (AISSEE), RMS-CET, RIMC Dehradun, Navodaya (JNVST),
              and NDA Foundation batch schedules.
            </p>
            <div style={{ display: 'grid', gap: '0.8rem', marginBlock: '1.5rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Phone size={16} style={{ color: 'var(--gold-400)' }} />
                <a href="tel:+919009897972">{meta?.phone || '+91 9009897972'}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <MessageCircle size={16} style={{ color: 'var(--gold-400)' }} />
                <a href="https://wa.me/918982376216" target="_blank" rel="noreferrer">{meta?.whatsapp || '+91 8982376216'}</a>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <Clock size={16} style={{ color: 'var(--gold-400)', marginTop: 3 }} />
                <span>{meta?.hours || 'Tuesday – Sunday: 10:00 AM – 7:00 PM (Mon Closed)'}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: 'var(--gold-400)', marginTop: 3 }} />
                <span>{meta?.address || 'AH-26, Vayu Nagar, Deen Dayal Nagar, Gwalior 474005'}</span>
              </div>
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.14)', paddingTop: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--gold-400)', fontWeight: 700 }}>
                <ShieldCheck size={17} />
                <span>4.9★ Rated · 1000+ Selections</span>
              </div>
              <Link to="/scholarship" className="btn btn-gold btn-sm" style={{ marginTop: '0.9rem', width: '100%' }}>
                Looking for Scholarship? Register →
              </Link>
            </div>
          </aside>

          {/* 3-Step Admission Enquiry Wizard */}
          <div className="card" style={{ padding: 'clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)', gridColumn: 'span 2 / auto' }}>
            {result ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0.5rem' }}>
                <CheckCircle2 size={54} style={{ color: 'var(--emerald-700)', marginInline: 'auto' }} />
                <h2 style={{ margin: '1rem 0 0.5rem', color: 'var(--navy-950)' }}>Enquiry Submitted Successfully!</h2>
                <p style={{ color: 'var(--ink-secondary)', maxWidth: '46ch', marginInline: 'auto' }}>
                  Thank you, <strong>{result.enquiry.parentName}</strong>. Your reference ID is{' '}
                  <strong style={{ color: 'var(--navy-900)' }}>{result.enquiry.referenceId}</strong> (saved in {result.storedIn}).
                  Our admissions counsellor will contact you on <strong>{result.enquiry.phone}</strong>.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.25rem' }}>
                  <button
                    type="button"
                    className="btn btn-navy"
                    onClick={() => {
                      setResult(null);
                      setStep(1);
                      setForm({ currentClass: '', targetExam: '', mode: '', course: '', pincode: '', city: '', parentName: '', studentName: '', phone: '', email: '' });
                    }}
                  >
                    Submit Another Enquiry
                  </button>
                  <Link to="/our-course" className="btn btn-ghost">Explore Courses</Link>
                </div>
              </div>
            ) : (
              <>
                <nav className="wizard-steps" aria-label="Enquiry progress">
                  <div className={`wizard-step ${step === 1 ? 'active' : step > 1 ? 'done' : ''}`} aria-current={step === 1 ? 'step' : undefined}>
                    1. Class &amp; Exam
                  </div>
                  <div className={`wizard-step ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`} aria-current={step === 2 ? 'step' : undefined}>
                    2. Mode &amp; City
                  </div>
                  <div className={`wizard-step ${step === 3 ? 'active' : ''}`} aria-current={step === 3 ? 'step' : undefined}>
                    3. Details
                  </div>
                </nav>

                {step === 1 && (
                  <div style={{ display: 'grid', gap: '1.35rem' }}>
                    <h2 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--navy-950)' }}>Step 1: Class &amp; Target Exam</h2>
                    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.6rem' }}>Student’s Class *</legend>
                      <div className="option-grid">
                        {CLASSES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            className={`option-tile ${form.currentClass === c ? 'selected' : ''}`}
                            aria-pressed={form.currentClass === c}
                            onClick={() => {
                              setForm((p) => ({ ...p, currentClass: c }));
                              setStepError('');
                            }}
                          >
                            Class {c}
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.6rem' }}>Target Exam *</legend>
                      <div className="option-grid wide">
                        {EXAMS.map((ex) => (
                          <button
                            key={ex}
                            type="button"
                            className={`option-tile ${form.targetExam === ex ? 'selected' : ''}`}
                            aria-pressed={form.targetExam === ex}
                            onClick={() => {
                              setForm((p) => ({ ...p, targetExam: ex }));
                              setStepError('');
                            }}
                          >
                            {ex}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    {stepError && <div className="status-box error" role="alert">{stepError}</div>}

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button id="tpc-next-1" type="button" className="btn btn-gold btn-lg" onClick={nextFrom1}>
                        <span>Continue</span>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div style={{ display: 'grid', gap: '1.25rem' }}>
                    <div>
                      <span className="tag tag-teal" style={{ marginBottom: '0.5rem' }}>
                        Selected: Class {form.currentClass} | {form.targetExam}
                      </span>
                      <h2 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--navy-950)' }}>Step 2: Mode, Course &amp; City</h2>
                    </div>
                    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.6rem' }}>Preferred Mode *</legend>
                      <div className="option-grid wide">
                        {MODES.map((m) => (
                          <button
                            key={m}
                            type="button"
                            className={`option-tile ${form.mode === m ? 'selected' : ''}`}
                            aria-pressed={form.mode === m}
                            onClick={() => {
                              setForm((p) => ({ ...p, mode: m }));
                              setStepError('');
                            }}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </fieldset>

                    <div className="form-grid">
                      <div className="field full">
                        <label htmlFor="tpc-course">Course (Optional)</label>
                        <select id="tpc-course" value={form.course} onChange={(e) => setForm((p) => ({ ...p, course: e.target.value }))}>
                          {COURSES.map((c) => (
                            <option key={c} value={c === COURSES[0] ? '' : c}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div className="field">
                        <label htmlFor="tpc-pincode">Pincode (Optional — fills city)</label>
                        <input
                          id="tpc-pincode"
                          type="text"
                          inputMode="numeric"
                          maxLength={6}
                          value={form.pincode}
                          onChange={(e) => handlePincode(e.target.value)}
                          placeholder="e.g. 474005"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tpc-city">City / District (Optional)</label>
                        <input
                          id="tpc-city"
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm((p) => ({ ...p, city: e.target.value }))}
                          placeholder="e.g. Gwalior"
                        />
                      </div>
                    </div>

                    {stepError && <div className="status-box error" role="alert">{stepError}</div>}

                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button id="tpc-back-2" type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                      <button id="tpc-next-2" type="button" className="btn btn-gold btn-lg" onClick={nextFrom2}>
                        <span>Continue</span>
                        <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.25rem' }}>
                    <div>
                      <span className="tag tag-teal" style={{ marginBottom: '0.5rem' }}>
                        Selected: Class {form.currentClass} | {form.targetExam} | {form.mode}
                      </span>
                      <h2 style={{ margin: 0, fontSize: '1.35rem', color: 'var(--navy-950)' }}>Step 3: Parent &amp; Student Details</h2>
                    </div>

                    <div className="form-grid">
                      <div className="field">
                        <label htmlFor="tpc-parent-name">Parent’s Name *</label>
                        <input
                          id="tpc-parent-name"
                          name="parent_name"
                          required
                          value={form.parentName}
                          onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
                          placeholder="Enter parent or guardian name"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tpc-student-name">Student’s Name *</label>
                        <input
                          id="tpc-student-name"
                          name="student_name"
                          required
                          value={form.studentName}
                          onChange={(e) => setForm((p) => ({ ...p, studentName: e.target.value }))}
                          placeholder="Enter student full name"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tpc-mobile">Mobile Number (WhatsApp preferred) *</label>
                        <input
                          id="tpc-mobile"
                          name="mobile"
                          type="tel"
                          required
                          maxLength={10}
                          value={form.phone}
                          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                          placeholder="10-digit mobile number"
                        />
                      </div>
                      <div className="field">
                        <label htmlFor="tpc-email">Email Address (Optional)</label>
                        <input
                          id="tpc-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                          placeholder="name@example.com"
                        />
                      </div>
                    </div>

                    {stepError && <div className="status-box error" role="alert">{stepError}</div>}

                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                      <button id="tpc-back-3" type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
                        <ArrowLeft size={16} />
                        <span>Back</span>
                      </button>
                      <button id="tpc-submit" type="submit" className="btn btn-gold btn-lg" disabled={submitting}>
                        {submitting ? 'Submitting...' : 'Submit Enquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
