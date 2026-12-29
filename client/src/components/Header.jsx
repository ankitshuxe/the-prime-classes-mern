import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  GraduationCap,
  Menu,
  Phone,
  Shield,
  Smartphone,
  X,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  {
    label: 'Courses & Batches',
    id: 'courses',
    children: [
      { label: 'Offline Courses', desc: 'Gwalior Campus (Class 1–10)', to: '/our-course#offline-courses' },
      { label: 'Online Courses & Test Series', desc: 'Live batches & Pariksha Tests', to: '/our-course#online-courses' },
      { label: 'All Courses Overview', desc: 'Compare exams & batches', to: '/our-course' },
      { label: 'Our Services', desc: 'AISSEE, RMS, RIMC & JNVST', to: '/services' },
    ],
  },
  { label: 'Products', to: '/our-products' },
  { label: 'Results', to: '/testimonials' },
  {
    label: 'Admissions',
    id: 'admissions',
    children: [
      { label: 'Scholarship Registration', desc: 'Regular & Mega Test 2027', to: '/scholarship' },
      { label: 'Admission Enquiry', desc: '3-step batch recommendation', to: '/enquiry' },
      { label: 'Admission FAQs', desc: 'Common parent questions (हिं/En)', to: '/faqs' },
    ],
  },
  {
    label: 'More',
    id: 'more',
    children: [
      { label: 'Blog & Exam Guides', desc: 'Cut-offs, admit cards & tips', to: '/category/blog' },
      { label: 'Gallery', desc: 'Campus, PT & felicitation photos', to: '/our-gallery' },
      { label: 'Careers', desc: 'Join faculty & staff in Gwalior', to: '/career' },
      { label: 'Student Corner', desc: 'Answer keys, PYQs & notes', to: '/student-corner' },
      { label: 'Contact Us', desc: 'Visit or call admissions desk', to: '/contact' },
    ],
  },
];

export default function Header() {
  const { data } = useSiteData();
  const meta = data?.meta;
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState(null);
  const [pinnedDropdown, setPinnedDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
    setMobileSub(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function onDocClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const isCurrent = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to.split('#')[0]);
  };

  return (
    <header className="site-header" ref={navRef}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      {/* Slim Academic Utility Top Bar (Ref 3) */}
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-left">
            <span className="utility-link utility-hours">
              <Clock size={13} aria-hidden="true" />
              Tue–Sun: 10:00 AM – 7:00 PM (Mon Closed)
            </span>
            <a className="utility-link" href={`tel:${(meta?.phone || '+919009897972').replace(/\s/g, '')}`}>
              <Phone size={13} aria-hidden="true" />
              {meta?.phone || '+91 9009897972'}
            </a>
          </div>
          <div className="utility-right">
            <Link className="utility-link" to="/student-corner">
              Student Corner
            </Link>
            <Link className="utility-link" to="/enquiry">
              Enquire Now
            </Link>
            <a
              className="utility-link"
              href={meta?.playStoreUrl || 'https://play.google.com/store/apps/details?id=co.bolton.iaoxy'}
              target="_blank"
              rel="noreferrer"
            >
              <Smartphone size={13} aria-hidden="true" />
              Official App
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="header-main">
        <div className="container header-inner">
          <Link to="/" className="brand-lockup" aria-label="The Prime Classes Home">
            <span className="brand-crest" aria-hidden="true">
              <Shield size={22} strokeWidth={2.4} />
            </span>
            <span className="brand-text">
              <span className="brand-name">The Prime Classes</span>
              <span className="brand-sub">Gwalior · Defence Coaching</span>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <li
                    key={item.id}
                    className="nav-item"
                    onMouseEnter={() => {
                      if (window.matchMedia('(hover: hover)').matches && !pinnedDropdown) {
                        setOpenDropdown(item.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia('(hover: hover)').matches && pinnedDropdown !== item.id) {
                        setOpenDropdown(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="nav-trigger"
                      aria-expanded={openDropdown === item.id}
                      aria-controls={`dd-${item.id}`}
                      onClick={() => {
                        if (pinnedDropdown === item.id) {
                          setPinnedDropdown(null);
                          setOpenDropdown(null);
                        } else {
                          setPinnedDropdown(item.id);
                          setOpenDropdown(item.id);
                        }
                      }}
                    >
                      <span>{item.label}</span>
                      <ChevronDown size={15} aria-hidden="true" />
                    </button>
                    {openDropdown === item.id && (
                      <ul id={`dd-${item.id}`} className="nav-dropdown-panel">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link to={sub.to}>
                              <span>{sub.label}</span>
                              <span className="dd-desc">{sub.desc}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.to} className="nav-item">
                    <Link
                      to={item.to}
                      className="nav-link"
                      aria-current={isCurrent(item.to) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/scholarship" className="btn btn-gold btn-sm">
              <GraduationCap size={16} aria-hidden="true" />
              <span>Scholarship</span>
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              <span>Menu</span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav id="mobile-nav-drawer" className="mobile-drawer" aria-label="Mobile Navigation">
          <div className="container">
            <ul className="mobile-nav-list">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="mobile-nav-trigger"
                      aria-expanded={mobileSub === item.id}
                      onClick={() => setMobileSub((cur) => (cur === item.id ? null : item.id))}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={17}
                        aria-hidden="true"
                        style={{
                          transform: mobileSub === item.id ? 'rotate(180deg)' : 'none',
                          transition: 'transform 160ms ease',
                        }}
                      />
                    </button>
                    {mobileSub === item.id && (
                      <ul className="mobile-sublist">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link to={sub.to}>{sub.label}</Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="mobile-nav-link"
                      aria-current={isCurrent(item.to) ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
            <div style={{ marginTop: '1rem', display: 'grid', gap: '0.6rem' }}>
              <Link to="/mega-scholarship-test-2027" className="btn btn-gold">
                Mega Scholarship Test 2027
              </Link>
              <Link to="/enquiry" className="btn btn-outline-light">
                Enquire for Admission →
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
