import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Smartphone,
  Star,
  Trophy,
  Users,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import SelectionsChart from '../components/SelectionsChart';
import Accordion from '../components/Accordion';

const HERO_SLIDES = [
  {
    image: '/images/hero-cadets-campus.jpg',
    alt: '100+ Students Selected in Sainik School - The Prime Classes Gwalior',
    label: '100+ Sainik School Selections in 2026',
  },
  {
    image: '/images/about-students-group.jpg',
    alt: 'The Prime Classes Gwalior - Sainik School and RMS Exam Selection Banner',
    label: '119 Verified Selections Across AISSEE, RMS & RIMC',
  },
];

export default function HomePage() {
  const { data, setActiveVideo } = useSiteData();
  const [heroIdx, setHeroIdx] = useState(0);
  const [activeNotice, setActiveNotice] = useState(2);
  const carouselRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIdx((i) => (i + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const meta = data?.meta;
  const notices = data?.notices || [];
  const targetExams = data?.targetExams || [];
  const videos = data?.videos || [];
  const reviews = data?.reviews || [];
  const faqs = (data?.faqs || []).filter((f) => f.language === 'en').slice(0, 5);

  const scrollCarousel = (dir) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.72), behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Editorial Deep Navy Hero (Ref 1 angled bottom + Ref 2 visual showcase + inset photo) */}
      <section className="hero-wrap" aria-label="The Prime Classes Featured Banner">
        <div className="hero-accent-shape" aria-hidden="true" />
        <div className="container hero-grid">
          <div>
            <div className="hero-eyebrow">
              <Award size={15} aria-hidden="true" />
              <span>Gwalior’s Trusted Defence Entrance Institute · Since 2016</span>
            </div>
            <h1 className="hero-title">
              Turn Defence Ambition into <span className="editorial-italic">Achievement</span> &amp;{' '}
              <span className="editorial-italic">Selection</span>.
            </h1>
            <p className="hero-desc">
              Premier coaching for <strong>Sainik School (AISSEE)</strong>,{' '}
              <strong>Rashtriya Military School (RMS)</strong>, <strong>RIMC Dehradun</strong>, and{' '}
              <strong>Navodaya Vidyalaya (JNVST)</strong> — structured offline mentoring in Gwalior &amp;
              live online batches across India.
            </p>
            <div className="hero-cta-row">
              <Link to="/scholarship" className="btn btn-gold btn-lg">
                <GraduationCap size={19} aria-hidden="true" />
                <span>Scholarship Registration</span>
              </Link>
              <Link to="/enquiry" className="btn btn-outline-light btn-lg">
                <span>Enquire for Admission</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>

            <div className="hero-social-proof">
              <div className="hero-proof-stat">
                <strong>4.9★</strong>
                <span>841+ Google Reviews</span>
              </div>
              <div className="avatar-stack" aria-hidden="true">
                <img src="/images/exam-sainik-cadet.jpg" alt="" />
                <img src="/images/exam-rms-cadet.jpg" alt="" />
                <img src="/images/exam-rimc-cadet.jpg" alt="" />
                <img src="/images/exam-navodaya-student.jpg" alt="" />
              </div>
              <div className="hero-proof-stat">
                <strong style={{ color: '#fff', fontSize: '1.25rem' }}>1,000+</strong>
                <span>Selections in Last 10 Years</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-teal-corner" aria-hidden="true" />
            <div className="hero-main-frame">
              <img
                src={HERO_SLIDES[heroIdx].image}
                alt={HERO_SLIDES[heroIdx].alt}
                loading="eager"
              />
              <div className="hero-banner-controls" role="tablist" aria-label="Hero banner slides">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.label}
                    type="button"
                    role="tab"
                    aria-selected={idx === heroIdx}
                    aria-label={s.label}
                    className={`hero-dot ${idx === heroIdx ? 'active' : ''}`}
                    onClick={() => setHeroIdx(idx)}
                  />
                ))}
              </div>
            </div>

            <div className="hero-inset-card">
              <img src="/images/hero-inset-classroom.jpg" alt="Classroom mentoring session at The Prime Classes Gwalior" />
              <div className="hero-inset-caption">
                <span>Small Focused Batches</span>
                <span style={{ color: 'var(--gold-600)' }}>2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Trust Bar straddling Hero cut (Ref 1) */}
      <div className="container trust-strip-wrap">
        <div className="trust-strip">
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Trophy size={20} />
            </span>
            <div>
              <strong>1,000+ Selections</strong>
              <span>Last 10 Years across AISSEE, RMS &amp; RIMC</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Award size={20} />
            </span>
            <div>
              <strong>2026 Verified Results</strong>
              <span>100 Sainik School · 18 RMS · 1 RIMC</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <Star size={20} />
            </span>
            <div>
              <strong>4.9★ Rated Coaching</strong>
              <span>841+ verified parent reviews in Gwalior</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon" aria-hidden="true">
              <ShieldCheck size={20} />
            </span>
            <div>
              <strong>Reg. No. C/1737531</strong>
              <span>Trusted institute founded 31 Aug 2016</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements & Results Ticker (exact copy preserved) */}
      <div className="results-ticker" aria-label="Achievements and scholarship announcement ticker">
        <div className="ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} style={{ display: 'inline-flex', alignItems: 'center', gap: '2rem' }} aria-hidden={dup === 1}>
              <Link to="/mega-scholarship-test-2027" className="ticker-item hindi-text" style={{ color: 'var(--navy-900)' }}>
                <span>🎉 मेगा स्कॉलरशिप टेस्ट में आज ही जॉइन कीजिए (17 जनवरी 2027) →</span>
              </Link>
              <span className="ticker-item">🏆 1000+ Selections in Last 10 Years</span>
              <span className="ticker-item">2026 Results: 100 Sainik School | 18 RMS | 1 RIMC</span>
              <span className="ticker-item">4.9★ Rated Coaching in Gwalior</span>
              <span className="ticker-item">New Offline &amp; Online Batches Open</span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Target Exams Portrait Showcase (Ref 1 Signature Layout) */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Focused Entrance Coaching</span>
            <h2 className="section-title">
              Inspiring Top Ranks for Our <span className="editorial-italic">Target Exams</span>
            </h2>
            <p className="section-subtitle">
              Structured classroom and online programmes tailored for India’s top military and residential schools.
            </p>
          </div>

          <div className="exams-grid">
            {targetExams.map((exam) => (
              <Link key={exam.slug} to={exam.href} className="exam-card">
                <div className="exam-portrait-frame">
                  <img src={exam.image} alt={`${exam.title} coaching at The Prime Classes`} loading="lazy" />
                  <span className="exam-ribbon">{exam.tag}</span>
                </div>
                <div className="exam-card-meta">
                  <span>• {exam.shortLabel}</span>
                </div>
                <h3 className="exam-card-title">{exam.title}</h3>
                <p className="exam-card-desc">{exam.description}</p>
                <span className="exam-card-link">
                  Explore Course <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Important Exam Updates & Alerts — Stacked Dark Editorial Bars (Ref 2) */}
      <section className="section notice-band">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">
                <Bell size={14} aria-hidden="true" />
                Live Exam Updates • Official Notice Board
              </span>
              <h2 className="section-title" style={{ marginBottom: '0.35rem' }}>
                Important Exam Updates &amp; <span className="editorial-italic">Alerts</span>
              </h2>
              <p className="section-subtitle">
                Defence entrance exams, scholarship tests, admit cards, and free study resources.
              </p>
            </div>
            <Link to="/student-corner" className="btn btn-outline-light btn-sm">
              <span>View All Exam Alerts</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="notice-stack">
            {notices.map((notice, idx) => (
              <Link
                key={notice.title}
                to={notice.href}
                className={`notice-bar ${activeNotice === idx ? 'is-highlighted' : ''}`}
                onMouseEnter={() => setActiveNotice(idx)}
                onFocus={() => setActiveNotice(idx)}
              >
                <span className="notice-date">{notice.date || '2026–27'}</span>
                <div className="notice-bar-title">
                  <span className={`tag ${notice.urgent ? 'tag-urgent' : 'tag-teal'}`}>
                    {notice.badge || 'NEW'}
                  </span>
                  <span>{notice.title}</span>
                </div>
                <span className="notice-bar-cta">
                  <span>{notice.ctaLabel || 'Open'}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selections Growth (2020–2026) Interactive Stacked/Grouped Chart (Ref 2 KPI Band) */}
      <section className="section">
        <div className="container">
          <SelectionsChart rows={data?.selectionsGrowth} />
        </div>
      </section>

      {/* 6. Offline Campus vs Online Learning (Ref 3 Split Comparison) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Choose Your Learning Mode</span>
            <h2 className="section-title">
              Gwalior Offline Campus &amp; <span className="editorial-italic">Pan-India</span> Online
            </h2>
            <p className="section-subtitle">
              Whether your child learns in our disciplined Gwalior classrooms or from home across India,
              every batch follows the exact same Prime Classes testing and mentoring system.
            </p>
          </div>

          <div className="campus-split-grid">
            <article className="campus-card">
              <div className="campus-card-media">
                <img src="/images/hero-inset-classroom.jpg" alt="Gwalior Offline Campus classroom" loading="lazy" />
              </div>
              <div className="campus-card-body">
                <span className="tag tag-navy" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  Classroom • Gwalior
                </span>
                <div className="campus-rule" />
                <h3>Gwalior Offline Campus</h3>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                    <span>Pre-Foundation (Up to Class 3rd) &amp; Foundation (Up to Class 4th)</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                    <span>Target Batches for Sainik School, RMS &amp; Navodaya (Class 5th &amp; 6th)</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                    <span>RIMC Coaching (Class 6th, 7th &amp; 8th) — Written + Viva</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                    <span>
                      Senior Batches (Class 8th &amp; 9th) &amp;{' '}
                      <Link to="/nda-foundation-coaching-in-gwalior" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                        NDA Foundation (Class 9th &amp; 10th)
                      </Link>
                    </span>
                  </li>
                </ul>
                <Link to="/our-course#offline-courses" className="btn btn-navy">
                  <span>Explore Offline Courses</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>

            <article className="campus-card campus-card-dark">
              <div className="campus-card-media">
                <img src="/images/brahmastra-books.jpg" alt="Online Courses, Pariksha Test Series and Brahmastra books" loading="lazy" />
              </div>
              <div className="campus-card-body">
                <span className="tag tag-gold" style={{ alignSelf: 'flex-start', marginBottom: '0.75rem' }}>
                  Pan-India • Official App
                </span>
                <div className="campus-rule" />
                <h3 style={{ color: '#fff' }}>Online Courses, Test Series &amp; App</h3>
                <ul className="check-list" style={{ color: 'rgba(235, 242, 252, 0.9)' }}>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--gold-400)', flexShrink: 0, marginTop: 2 }} />
                    <span>Live &amp; recorded batches: Aarambh 2.0, Aaveg, Sankalp (RIMC) &amp; Navodaya</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--gold-400)', flexShrink: 0, marginTop: 2 }} />
                    <span>OMR-pattern &amp; online Pariksha Test Series with instant analysis</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--gold-400)', flexShrink: 0, marginTop: 2 }} />
                    <span>Free demo classes &amp; Senior RMS starter course</span>
                  </li>
                  <li>
                    <CheckCircle2 size={18} style={{ color: 'var(--gold-400)', flexShrink: 0, marginTop: 2 }} />
                    <span>Order Brahmastra books &amp; study material from our store</span>
                  </li>
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <Link to="/our-course#online-courses" className="btn btn-gold">
                    <span>Explore Online Courses</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href={meta?.playStoreUrl || 'https://play.google.com/store/apps/details?id=co.bolton.iaoxy'}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-outline-light"
                  >
                    <Smartphone size={16} aria-hidden="true" />
                    <span>Google Play</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Video Spotlight with Outlined Display Motif (Ref 1) */}
      <section className="section section-white" style={{ paddingBottom: '1.5rem' }}>
        <div className="container">
          <div className="spotlight-stage">
            <span className="spotlight-outline-text spotlight-outline-top" aria-hidden="true">
              building
            </span>
            <span className="spotlight-outline-text spotlight-outline-side" aria-hidden="true">
              officers
            </span>
            <button
              type="button"
              className="spotlight-card"
              onClick={() =>
                videos[0] &&
                setActiveVideo(videos[0])
              }
              aria-label="Play featured student success story: Aditya Sengar AIR 51"
            >
              <img src="/images/video-spotlight-auditorium.jpg" alt="The Prime Classes Felicitation Auditorium" />
              <span className="spotlight-play-btn" aria-hidden="true">
                <Play size={30} fill="currentColor" style={{ marginLeft: 3 }} />
              </span>
              <div className="spotlight-overlay">
                <span className="tag tag-urgent" style={{ alignSelf: 'flex-start', marginBottom: '0.65rem' }}>
                  Featured Success Story
                </span>
                <h2 style={{ margin: '0 0 0.25rem', fontSize: 'clamp(1.4rem, 1.1rem + 1.4vw, 2.3rem)', fontWeight: 800 }}>
                  Unlocking <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Potential</span> and Shaping Young Cadets
                </h2>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(232,239,250,0.88)' }}>
                  Watch Aditya Sengar — Sainik School (AIR 51) &amp; RMS Dholpur share his preparation journey.
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 8. Selected Students Video Testimonials Carousel (All 12 exact YouTube IDs) */}
      <section className="section section-white" style={{ paddingTop: '2.5rem' }}>
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="kicker">Verified Results</span>
              <h2 className="section-title" style={{ marginBottom: 0 }}>
                Selected Students <span className="editorial-italic">Video</span> Testimonials
              </h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <div className="carousel-btn-group">
                <button
                  type="button"
                  className="circle-icon-btn"
                  aria-label="Scroll testimonials left"
                  onClick={() => scrollCarousel(-1)}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="circle-icon-btn"
                  aria-label="Scroll testimonials right"
                  onClick={() => scrollCarousel(1)}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="video-carousel-wrap">
            <div className="video-track" ref={carouselRef}>
              {videos.map((v) => (
                <button
                  key={v.youtubeId}
                  type="button"
                  className="video-card"
                  onClick={() => setActiveVideo(v)}
                  aria-label={`Play video testimonial of ${v.name}, ${v.achievement}`}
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

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/testimonials" className="btn btn-outline-navy">
              <span>View All Selected Students</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. Why Choose The Prime Classes (Ref 2 4-card architectural row) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Why Choose The Prime Classes</span>
            <h2 className="section-title">
              Built for Discipline, Clarity &amp; <span className="editorial-italic">Top Ranks</span>
            </h2>
            <a
              href={meta?.googleReviewsUrl || 'https://share.google/nxM808zcoIfXyi7QH'}
              target="_blank"
              rel="noreferrer"
              className="tag tag-gold"
              style={{ marginTop: '0.5rem', padding: '0.45rem 1rem', fontSize: '0.8rem' }}
            >
              ★ 4.9★ Rated (841+ Google Reviews)
            </a>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon-ring" aria-hidden="true">
                <Award size={28} />
              </div>
              <h3>Expert Defence Faculty</h3>
              <p>Dedicated subject mentors specializing in AISSEE, RMS-CET, RIMC, JNVST &amp; NDA Foundation patterns.</p>
            </div>
            <div className="why-card featured">
              <div className="why-icon-ring" aria-hidden="true">
                <ClipboardCheck size={28} />
              </div>
              <h3>Regular OMR &amp; Online Mock Tests</h3>
              <p>Weekly exam-hall simulations on OMR sheets and online tests with clear error analysis &amp; feedback.</p>
            </div>
            <div className="why-card">
              <div className="why-icon-ring" aria-hidden="true">
                <Users size={28} />
              </div>
              <h3>Small Focused Batches</h3>
              <p>Personal attention, quick doubt-clearing, and regular parent updates so no student falls behind.</p>
            </div>
            <div className="why-card">
              <div className="why-icon-ring" aria-hidden="true">
                <BookOpen size={28} />
              </div>
              <h3>Brahmastra Study Material &amp; Discipline</h3>
              <p>Pattern-aligned model papers, module sets, PYQs &amp; structured daily study habits built for top ranks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Parent Reviews (Ref 2 dark featured card + light cards) */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Testimonials</span>
            <h2 className="section-title">
              Voices From Our <span className="editorial-italic">Parents &amp; Cadets</span>
            </h2>
          </div>

          <div className="reviews-grid">
            {reviews.slice(0, 6).map((rev, idx) => (
              <article key={rev.author} className={`review-card ${idx === 0 ? 'featured' : ''}`}>
                <div>
                  <div className="review-stars" aria-label={`${rev.rating} out of 5 stars`}>
                    {'★'.repeat(rev.rating || 5)}
                  </div>
                  <p style={{ marginTop: '0.75rem' }}>“{rev.text}”</p>
                </div>
                <div className="review-author">
                  <div className="review-initials" aria-hidden="true">
                    {rev.author
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{rev.author}</div>
                    <div style={{ fontSize: '0.77rem', opacity: 0.75 }}>{rev.role || 'Google Review'}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Split FAQ Section (Ref 2 sunlit campus photo + accordion) */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Frequently Asked Questions</span>
            <h2 className="section-title">
              Answers for Parents &amp; <span className="editorial-italic">Aspirants</span>
            </h2>
          </div>

          <div className="faq-split">
            <div className="faq-photo-card">
              <img src="/images/faq-campus-building.jpg" alt="Academic campus architecture" loading="lazy" />
            </div>
            <div>
              <Accordion items={faqs} defaultOpen={0} />
              <div style={{ marginTop: '1.25rem' }}>
                <Link to="/faqs" className="btn btn-ghost btn-sm">
                  <span>View All FAQs (Hindi &amp; English)</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Radiant Final CTA Banner (Ref 2) */}
      <section className="section section-white">
        <div className="container">
          <div className="cta-banner">
            <span className="kicker" style={{ position: 'relative' }}>Start Your Preparation</span>
            <h2>Download The Prime Classes Android App &amp; Book Free Counselling</h2>
            <p>
              Get live &amp; recorded batches, test series, and instant exam alerts — or talk directly
              with our admissions desk in Gwalior (Tue–Sun, 10:00 AM – 7:00 PM).
            </p>
            <div className="cta-actions">
              <a
                href={meta?.playStoreUrl || 'https://play.google.com/store/apps/details?id=co.bolton.iaoxy'}
                target="_blank"
                rel="noreferrer"
                className="btn btn-navy btn-lg"
              >
                <Smartphone size={18} aria-hidden="true" />
                <span>Get it on Google Play</span>
              </a>
              <a href="tel:+919009897972" className="btn btn-gold btn-lg">
                <Phone size={18} aria-hidden="true" />
                <span>Call +91 9009897972</span>
              </a>
              <a
                href="https://wa.me/918982376216"
                target="_blank"
                rel="noreferrer"
                className="btn btn-emerald btn-lg"
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
