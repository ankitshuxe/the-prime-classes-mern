import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Play } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import SelectionsChart from '../components/SelectionsChart';

export default function ResultsPage() {
  const { data, setActiveVideo } = useSiteData();
  const [filter, setFilter] = useState('All');
  const [resData, setResData] = useState(null);

  useEffect(() => {
    fetch(`/api/results${filter === 'All' ? '' : `?examGroup=${encodeURIComponent(filter)}`}`)
      .then((r) => r.json())
      .then((json) => setResData(json))
      .catch(() => {});
  }, [filter]);

  const videos = resData?.videos || data?.videos || [];
  const reviews = resData?.reviews || data?.reviews || [];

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
            <Link to="/">Home</Link> <span>›</span> <span>Results &amp; Testimonials</span>
          </div>
          <span className="kicker">Verified Selections &amp; Stories</span>
          <h1>
            Our <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Selected</span> Students
          </h1>
          <p>
            Over 1,000+ selections in the last 10 years, backed by real parent voices, Google reviews,
            and year-by-year verified results across AISSEE, RMS &amp; RIMC.
          </p>
        </div>
      </section>

      <div className="container" style={{ marginTop: '-1.75rem', position: 'relative', zIndex: 4 }}>
        <div className="trust-strip" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          <div className="trust-item" style={{ flexDirection: 'column', gap: '0.15rem' }}>
            <strong style={{ fontSize: '1.6rem' }}>79</strong>
            <span>Video Testimonials Archive</span>
          </div>
          <div className="trust-item" style={{ flexDirection: 'column', gap: '0.15rem' }}>
            <strong style={{ fontSize: '1.6rem' }}>45</strong>
            <span>RMS Selections Featured</span>
          </div>
          <div className="trust-item" style={{ flexDirection: 'column', gap: '0.15rem' }}>
            <strong style={{ fontSize: '1.6rem' }}>33</strong>
            <span>Sainik School Selections Featured</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">All Selected Students</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>Watch Success Stories</h2>
            </div>
            <div className="filter-pills" role="tablist" aria-label="Filter results by exam">
              {[
                ['All', 'All (79)'],
                ['RMS', 'RMS (45)'],
                ['Sainik School', 'Sainik School (33)'],
              ].map(([val, label]) => (
                <button
                  key={val}
                  type="button"
                  role="tab"
                  aria-selected={filter === val}
                  className={`filter-pill ${filter === val ? 'active' : ''}`}
                  onClick={() => setFilter(val)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid-4">
            {videos.map((v) => (
              <button
                key={v.youtubeId}
                type="button"
                className="video-card"
                onClick={() => setActiveVideo(v)}
              >
                <div className="video-thumb">
                  <img
                    src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt={`${v.name} - ${v.achievement}`}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = '/images/about-students-group.jpg';
                    }}
                  />
                  <span className="video-year-pill">{v.year || v.examGroup}</span>
                  <span className="video-play-chip" aria-hidden="true">
                    <span className="video-play-circle">
                      <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                    </span>
                  </span>
                </div>
                <div className="video-info">
                  <strong>{v.name}</strong>
                  <span>{v.achievement}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SelectionsChart rows={resData?.selectionsGrowth || data?.selectionsGrowth} />
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">Google Reviews</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>4.9 ★★★★★ (841 Reviews)</h2>
            </div>
            <a
              href={data?.meta?.googleReviewsUrl || 'https://share.google/nxM808zcoIfXyi7QH'}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-navy btn-sm"
            >
              Read All Reviews on Google <ExternalLink size={14} />
            </a>
          </div>
          <div className="reviews-grid">
            {reviews.map((rev, idx) => (
              <article key={rev.author} className={`review-card ${idx === 0 ? 'featured' : ''}`}>
                <div>
                  <div className="review-stars">★★★★★</div>
                  <p style={{ marginTop: '0.75rem' }}>“{rev.text}”</p>
                </div>
                <div className="review-author">
                  <div className="review-initials">{rev.author.slice(0, 2).toUpperCase()}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{rev.author}</div>
                    <div style={{ fontSize: '0.77rem', opacity: 0.72 }}>{rev.role || 'Parent'}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
