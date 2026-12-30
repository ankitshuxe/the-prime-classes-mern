import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ExternalLink, MessageCircle, Smartphone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function CoursesPage() {
  const { data } = useSiteData();
  const [courses, setCourses] = useState([]);
  const [examFilter, setExamFilter] = useState('all');

  useEffect(() => {
    const q = examFilter === 'all' ? '' : `?exam=${encodeURIComponent(examFilter)}`;
    fetch(`/api/courses${q}`)
      .then((r) => r.json())
      .then((json) => setCourses(json.courses || []))
      .catch(() => {});
  }, [examFilter]);

  const offline = courses.filter((c) => c.category === 'offline' || (c.category === 'test-series' && c.modeLabel?.includes('Offline')));
  const online = courses.filter((c) => c.category === 'online' || (c.category === 'test-series' && c.modeLabel?.includes('Online')));

  return (
    <>
      <section
        className="page-hero"
        style={{
          '--page-hero-bg':
            "url('https://plus.unsplash.com/premium_photo-1664300897489-fd98eee64faf?auto=format&fit=crop&w=1920&q=85')",
        }}
      >
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Courses &amp; Batches</span>
          </div>
          <span className="kicker">Structured Entrance Programmes</span>
          <h1>
            Offline &amp; Online <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Courses &amp; Batches</span>
          </h1>
          <p>
            From early Pre-Foundation (Class 1–3) to Sainik School, RMS, RIMC, Navodaya, and NDA Foundation —
            choose disciplined campus classrooms in Gwalior or live app batches across India.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
            <a href="#offline-courses" className="btn btn-gold">Offline Courses (Gwalior)</a>
            <a href="#online-courses" className="btn btn-outline-light">Online Courses &amp; App</a>
            <Link to="/our-products" className="btn btn-outline-light">Books &amp; Merchandise</Link>
          </div>
        </div>
      </section>

      <section className="section section-tight section-white" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <strong style={{ fontSize: '0.9rem', color: 'var(--navy-950)' }}>Filter by Target Exam:</strong>
          <div className="filter-pills">
            {['all', 'Sainik School', 'RMS', 'RIMC', 'Navodaya', 'Foundation', 'NDA Foundation'].map((ex) => (
              <button
                key={ex}
                type="button"
                className={`filter-pill ${examFilter === ex ? 'active' : ''}`}
                onClick={() => setExamFilter(ex)}
              >
                {ex === 'all' ? 'All Exams' : ex}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section A — Offline Courses */}
      <section className="section" id="offline-courses">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">Section A • Gwalior Campus</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Offline Courses (Gwalior)</h2>
            </div>
            <Link to="/enquiry" className="btn btn-navy btn-sm">Enquire Now →</Link>
          </div>

          <div className="grid-3">
            {offline.map((course) => (
              <article key={course.slug} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="tag tag-navy">{course.classes}</span>
                  <span className="tag tag-gold">{course.badge}</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-950)' }}>
                  {course.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {course.description}
                </p>
                <ul className="check-list" style={{ margin: 0, gap: '0.45rem' }}>
                  {(course.highlights || []).map((h) => (
                    <li key={h} style={{ fontSize: '0.84rem' }}>
                      <CheckCircle2 size={15} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link to={course.detailPath || '/enquiry'} className="btn btn-navy btn-sm">
                    <span>Enquire Now</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a
                    href={`https://wa.me/918982376216?text=${encodeURIComponent(`Hello! I want details for ${course.title}.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-emerald btn-sm"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section B — Online Courses & Test Series */}
      <section className="section section-alt" id="online-courses">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">Section B • Official App &amp; Web Store</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Online Courses &amp; Test Series</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <a href={data?.meta?.playStoreUrl} target="_blank" rel="noreferrer" className="btn btn-navy btn-sm">
                <Smartphone size={15} aria-hidden="true" />
                <span>Google Play App</span>
              </a>
              <a href={data?.meta?.webStoreUrl} target="_blank" rel="noreferrer" className="btn btn-gold btn-sm">
                <ExternalLink size={15} aria-hidden="true" />
                <span>Open Web Store</span>
              </a>
            </div>
          </div>

          <div className="grid-3">
            {online.map((course) => (
              <article key={course.slug} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span className="tag tag-teal">{course.classes}</span>
                  <span className="tag tag-emerald">{course.badge}</span>
                </div>
                <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: 'var(--navy-950)' }}>
                  {course.title}
                </h3>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                  {course.description}
                </p>
                <ul className="check-list" style={{ margin: 0, gap: '0.45rem' }}>
                  {(course.highlights || []).map((h) => (
                    <li key={h} style={{ fontSize: '0.84rem' }}>
                      <CheckCircle2 size={15} style={{ color: 'var(--emerald-700)', flexShrink: 0, marginTop: 2 }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                  <Link to={course.detailPath || '/enquiry'} className="btn btn-outline-navy btn-sm">
                    View Details
                  </Link>
                  <a href={data?.meta?.webStoreUrl || 'https://iaoxy.courses.store/'} target="_blank" rel="noreferrer" className="btn btn-gold btn-sm">
                    Open in Store ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
