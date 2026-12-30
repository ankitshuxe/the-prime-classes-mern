import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Search, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import Accordion from '../components/Accordion';

export function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    fetch('/api/blog')
      .then((r) => r.json())
      .then((j) => setPosts(j.posts || []))
      .catch(() => {});
  }, []);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link> <span>›</span> <span>Blog &amp; Exam Guides</span></div>
          <h1>Exam Guides &amp; <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Insights</span></h1>
          <p>Cut-off analyses, admit card checklists, syllabus breakdowns &amp; preparation strategies.</p>
        </div>
      </section>

      <section className="section">
        <div className="container grid-3">
          {posts.map((p) => (
            <article key={p.slug} className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={p.image} alt={p.title} style={{ width: '100%', aspectRatio: '16/10', objectFit: 'cover' }} />
              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                  <span className="tag tag-teal">{p.category}</span>
                  <span>{p.date} · {p.readTime}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800 }}>{p.title}</h2>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)', flex: 1 }}>{p.excerpt}</p>
                <button type="button" className="btn btn-navy btn-sm" style={{ alignSelf: 'flex-start', marginTop: '0.4rem' }} onClick={() => setActivePost(p)}>
                  Read Article <ArrowRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {activePost && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(20,46,40,0.72)', zIndex: 980, display: 'grid', placeItems: 'center', padding: '1rem' }}
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
        >
          <div className="card" style={{ width: 'min(740px, 100%)', maxHeight: '88dvh', overflowY: 'auto', padding: 0 }}>
            <div className="dialog-head">
              <h2 style={{ margin: 0 }}>{activePost.category} · {activePost.date}</h2>
              <button type="button" className="dialog-close" aria-label="Close article" onClick={() => setActivePost(null)}><X size={18} /></button>
            </div>
            <img src={activePost.image} alt="" style={{ width: '100%', aspectRatio: '16/8', objectFit: 'cover' }} />
            <div style={{ padding: '1.5rem' }}>
              <h3 style={{ margin: '0 0 1rem', fontSize: '1.45rem', color: 'var(--navy-950)' }}>{activePost.title}</h3>
              {(activePost.content || []).map((para, i) => (
                <p key={i} style={{ color: 'var(--ink-secondary)', lineHeight: 1.72 }}>{para}</p>
              ))}
              <Link to="/enquiry" className="btn btn-gold btn-sm" onClick={() => setActivePost(null)}>
                Enquire About Related Batch →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function GalleryPage() {
  const { data, setLightboxImage } = useSiteData();
  const items = data?.gallery || [];
  const cats = ['All', ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState('All');
  const shown = cat === 'All' ? items : items.filter((i) => i.category === cat);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link> <span>›</span> <span>Gallery</span></div>
          <h1>Our Precious <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Memories</span></h1>
          <p>Classrooms, OMR simulations, morning fitness drills, trophy felicitations &amp; proud achievers.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="filter-pills" style={{ marginBottom: '1.5rem' }}>
            {cats.map((c) => (
              <button key={c} type="button" className={`filter-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="grid-3">
            {shown.map((g) => (
              <button
                key={g.id}
                type="button"
                className="video-card"
                onClick={() => setLightboxImage(g)}
                aria-label={`Open full preview of ${g.title}`}
              >
                <img src={g.image} alt={g.title} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} loading="lazy" />
                <div className="video-info">
                  <strong>{g.title}</strong>
                  <span>{g.category}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function CareersPage() {
  const { data } = useSiteData();
  const depts = data?.careers || [];
  const [form, setForm] = useState({ department: '', fullName: '', phone: '', email: '', experience: '', message: '' });
  const [status, setStatus] = useState(null);

  async function submitJob(e) {
    e.preventDefault();
    setStatus(null);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Failed to submit');
      setStatus({ type: 'success', text: `Application submitted (${json.application.applicationId})! Stored in ${json.storedIn}.` });
      setForm({ department: '', fullName: '', phone: '', email: '', experience: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link> <span>›</span> <span>Careers</span></div>
          <h1>Build Your Career at <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>The Prime Classes</span></h1>
          <p>We value our educators and team members beyond measure — join us in shaping India’s future cadets.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '2.5rem' }}>
            {depts.map((d) => (
              <div key={d.title} className="card">
                <span className="tag tag-teal" style={{ marginBottom: '0.5rem' }}>{d.tag}</span>
                <h2 style={{ margin: '0 0 0.4rem', fontSize: '1.2rem' }}>{d.title}</h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{d.desc}</p>
              </div>
            ))}
          </div>
          <div className="card" style={{ maxWidth: '760px', marginInline: 'auto' }}>
            <h2 style={{ margin: '0 0 1rem' }}>Apply Now</h2>
            <form onSubmit={submitJob} className="form-grid">
              <div className="field">
                <label htmlFor="job-dept">Department *</label>
                <select id="job-dept" required value={form.department} onChange={(e) => setForm((p) => ({ ...p, department: e.target.value }))}>
                  <option value="">Select Department</option>
                  {depts.map((d) => <option key={d.title} value={d.title}>{d.title}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="job-name">Full Name *</label>
                <input id="job-name" required value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
              </div>
              <div className="field">
                <label htmlFor="job-phone">Phone *</label>
                <input id="job-phone" type="tel" required value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
              </div>
              <div className="field">
                <label htmlFor="job-email">Email *</label>
                <input id="job-email" type="email" required value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="field full">
                <label htmlFor="job-exp">Years of Experience &amp; Subjects</label>
                <input id="job-exp" value={form.experience} onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))} placeholder="e.g. 4 years teaching Maths for AISSEE/RMS" />
              </div>
              <div className="field full">
                <label htmlFor="job-msg">Note / Message</label>
                <textarea id="job-msg" value={form.message} onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))} />
              </div>
              {status && (
                <div className={`full status-box ${status.type}`} role="status">
                  {status.type === 'success' && <CheckCircle2 size={18} />}
                  <span>{status.text}</span>
                </div>
              )}
              <div className="full">
                <button type="submit" className="btn btn-gold">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqsPage() {
  const { data } = useSiteData();
  const [lang, setLang] = useState('hi');
  const [q, setQ] = useState('');
  const all = (data?.faqs || []).filter((f) => f.language === lang);
  const shown = q.trim()
    ? all.filter((f) => f.question.toLowerCase().includes(q.toLowerCase()) || f.answer.toLowerCase().includes(q.toLowerCase()))
    : all;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link> <span>›</span> <span>FAQs</span></div>
          <h1 className={lang === 'hi' ? 'hindi-text' : ''}>
            {lang === 'hi' ? 'सैनिक स्कूल और मिलिट्री स्कूल के लिए FAQs' : 'Frequently Asked Questions'}
          </h1>
          <div className="chart-mode-toggle" style={{ marginTop: '1rem' }}>
            <button type="button" className={`chart-mode-btn hindi-text ${lang === 'hi' ? 'active' : ''}`} onClick={() => setLang('hi')}>हिंदी (9)</button>
            <button type="button" className={`chart-mode-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>English</button>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="field" style={{ marginBottom: '1.5rem', position: 'relative' }}>
            <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
            <Search size={18} style={{ position: 'absolute', left: '0.9rem', top: '0.95rem', color: 'var(--ink-muted)' }} />
            <input
              id="faq-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={lang === 'hi' ? 'प्रश्न खोजें...' : 'Search questions...'}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
          <Accordion items={shown} defaultOpen={0} />
        </div>
      </section>
    </>
  );
}

export function LegalPage({ type = 'privacy' }) {
  const isPrivacy = type === 'privacy';
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs"><Link to="/">Home</Link> <span>›</span> <span>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</span></div>
          <h1>{isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}</h1>
          <p>{isPrivacy ? 'Last Updated: November 2026' : 'Effective November 2026 · Version 1.0'}</p>
        </div>
      </section>
      <section className="section">
        <div className="container card" style={{ maxWidth: '860px', padding: '2rem', lineHeight: 1.75, color: 'var(--ink-secondary)' }}>
          {isPrivacy ? (
            <>
              <h2 style={{ color: 'var(--navy-950)' }}>Information We Collect</h2>
              <p>The Prime Classes collects parent and student contact details submitted via our Admission Enquiry, Scholarship Registration, Mega Scholarship Test 2027, Order Enquiry, Career Application, and Contact forms strictly to provide educational counselling, test confirmation, and batch updates.</p>
              <h2 style={{ color: 'var(--navy-950)' }}>Communication Consent</h2>
              <p>We contact families via phone, WhatsApp, SMS, or email only regarding submitted enquiries or opt-in educational updates. You may request removal of your details anytime by emailing contact@theprimeclasses.com.</p>
              <h2 style={{ color: 'var(--navy-950)' }}>Data Security &amp; Contact</h2>
              <p>All submissions are stored securely. Complaint &amp; Privacy Desk: contact@theprimeclasses.com | +91 9009897972 | AH-26, Vayu Nagar, DD Nagar, Gwalior, MP 474005.</p>
            </>
          ) : (
            <>
              <h2 style={{ color: 'var(--navy-950)' }}>Admission &amp; Attendance Rules</h2>
              <p>Students enrolled in offline batches are expected to maintain at least 20 days of monthly attendance and participate in all weekly OMR mock assessments for optimal results.</p>
              <h2 style={{ color: 'var(--navy-950)' }}>Fee &amp; Refund Policy</h2>
              <p>Refund requests may be made within 3 days from the first class day (full refund minus issued commodities/books, processed within 7 working days via UPI). Late fee charges of ₹500 apply after scheduled due dates.</p>
              <h2 style={{ color: 'var(--navy-950)' }}>Support &amp; Complaint Department</h2>
              <p>Registration No.: C/1737531. For queries or formal complaints, reach contact@theprimeclasses.com or +91 9009897972 / +91 9993096871.</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>404 — Page Not Found</span>
          </div>
          <h1>404 — Page Not Found</h1>
          <p>The page you are looking for may have moved or does not exist.</p>
        </div>
      </section>
      <section className="section">
        <div className="container card" style={{ maxWidth: '720px', padding: '2.25rem', textAlign: 'center' }}>
          <span className="kicker">Error 404</span>
          <h2 className="section-title" style={{ marginTop: '0.35rem' }}>
            We couldn&apos;t find that page
          </h2>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.75rem' }}>
            Use one of the quick links below to continue exploring The Prime Classes courses, scholarship tests, or admissions desk.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
            <Link to="/our-course" className="btn btn-outline">
              Explore Courses
            </Link>
            <Link to="/scholarship" className="btn btn-gold">
              Scholarship Test
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Contact Admissions
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
