import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText, Lock, Smartphone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export function StudentCornerPage() {
  const { data } = useSiteData();
  const sc = data?.studentCorner;
  const pyqKeys = Object.keys(sc?.pyqs || { 'Sainik School (AISSEE)': [] });
  const [activeTab, setActiveTab] = useState(pyqKeys[0]);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>Student Corner</span>
          </div>
          <span className="kicker">Free Resources, Answer Keys &amp; Exam Alerts</span>
          <h1>Student <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Corner</span></h1>
          <p>Official answer keys (2026–27), exam-wise PYQs, mock test schedules, free notes &amp; latest notices.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.35rem' }}>
            <Link to="/student-login" className="btn btn-gold">
              <Lock size={16} />
              <span>Student Login Portal</span>
            </Link>
            <a href={data?.meta?.playStoreUrl} target="_blank" rel="noreferrer" className="btn btn-outline-light">
              <Smartphone size={16} />
              <span>Open Official App</span>
            </a>
          </div>
        </div>
      </section>

      {/* Answer Keys */}
      <section className="section">
        <div className="container">
          <span className="kicker">Official Solutions</span>
          <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>Answer Keys (2026–27)</h2>
          <div className="grid-2">
            {(sc?.answerKeys || []).map((k) => (
              <div key={`${k.exam}-${k.subject}`} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <div>
                  <span className="tag tag-emerald" style={{ marginBottom: '0.4rem' }}>{k.status}</span>
                  <h3 style={{ margin: '0 0 0.2rem', fontSize: '1.05rem' }}>{k.exam}</h3>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>{k.subject} · {k.classLabel}</p>
                </div>
                <Link to={k.url} className="btn btn-navy btn-sm">Open Guide →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Interactive PYQ Tabs */}
      <section className="section section-alt">
        <div className="container">
          <span className="kicker">Previous Year Question Papers</span>
          <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1rem' }}>Exam-Wise PYQs &amp; Free Mock Tests</h2>
          <div className="filter-pills" role="tablist" style={{ marginBottom: '1.25rem' }}>
            {pyqKeys.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`filter-pill ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Exam Year</th>
                  <th>{activeTab === 'RIMC' ? 'Class 8th Entry (June / Dec)' : 'Class 6 Paper'}</th>
                  <th>{activeTab === 'RIMC' ? 'Notes' : 'Class 9 Paper'}</th>
                </tr>
              </thead>
              <tbody>
                {(sc?.pyqs?.[activeTab] || []).map((row) => (
                  <tr key={row.year}>
                    <td><strong>{row.year}</strong></td>
                    <td><span className="tag tag-teal">{row.class6}</span></td>
                    <td><span className="tag tag-navy">{row.class9}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Free Notes & Alerts */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>Free Notes &amp; Study Material</h2>
          <div className="grid-4" style={{ marginBottom: '3.5rem' }}>
            {(sc?.notes || []).map((n) => (
              <div key={n.title} className="card">
                <BookOpen size={22} style={{ color: 'var(--teal-600)', marginBottom: '0.6rem' }} />
                <h3 style={{ margin: '0 0 0.35rem', fontSize: '1rem' }}>{n.title}</h3>
                <p style={{ margin: '0 0 0.75rem', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{n.desc}</p>
                <span className="tag tag-gold">{n.status}</span>
              </div>
            ))}
          </div>

          <h2 className="section-title" style={{ fontSize: '1.85rem', marginBottom: '1.25rem' }}>Exam Alerts &amp; Guides</h2>
          <div className="grid-2">
            {(sc?.alerts || []).map((a) => (
              <Link key={a.title} to={a.href} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                  <FileText size={18} style={{ color: 'var(--navy-800)', flexShrink: 0 }} />
                  <div>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>{a.title}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{a.date}</span>
                  </div>
                </div>
                <ArrowRight size={16} style={{ flexShrink: 0 }} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function StudentLoginPage() {
  const { data } = useSiteData();
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: '580px' }}>
        <div className="card" style={{ textAlign: 'center', padding: '2.75rem 2rem' }}>
          <Lock size={44} style={{ color: 'var(--navy-900)', display: 'block', marginInline: 'auto', marginBottom: '1rem' }} />
          <span className="tag tag-gold" style={{ marginBottom: '0.65rem' }}>Unified Student Portal • Coming Soon</span>
          <h1 style={{ margin: '0 0 0.6rem', fontSize: '1.85rem', color: 'var(--navy-950)' }}>Student Login Portal</h1>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.5rem' }}>
            Our unified web login portal is being rolled out. Until then, access your live batches,
            recordings, notes, and Pariksha Test Series via the official Android App or Web Store.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem' }}>
            <a href={data?.meta?.playStoreUrl} target="_blank" rel="noreferrer" className="btn btn-navy">
              <Smartphone size={16} />
              <span>Google Play App</span>
            </a>
            <a href={data?.meta?.webStoreUrl} target="_blank" rel="noreferrer" className="btn btn-gold">
              Open Web Store ↗
            </a>
            <Link to="/student-corner" className="btn btn-ghost">Back to Student Corner</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
