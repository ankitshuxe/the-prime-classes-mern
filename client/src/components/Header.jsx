import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  GraduationCap,
  Phone,
  Smartphone,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import BrandLogo from './BrandLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about-us' },
  {
    label: 'Courses',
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
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [headerHidden, setHeaderHidden] = useState(false);
  const navRef = useRef(null);
  const mobileBtnRef = useRef(null);
  const closeTimerRef = useRef(null);
  const lastScrollYRef = useRef(0);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearCloseTimer();
    setOpenDropdown(null);
    setPinnedDropdown(null);
    setMobileOpen(false);
    setMobileExpanded(null);
    setHeaderHidden(false);
    lastScrollYRef.current = window.scrollY || 0;
  }, [location.pathname, location.hash]);

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY || 0;
    let rafId = null;

    const updateHeaderVisibility = () => {
      rafId = null;
      const currentY = Math.max(0, window.scrollY || 0);
      const delta = currentY - lastScrollYRef.current;

      if (mobileOpen || openDropdown || pinnedDropdown || currentY <= 80) {
        setHeaderHidden(false);
        lastScrollYRef.current = currentY;
        return;
      }

      if (delta > 6) {
        setHeaderHidden(true);
        lastScrollYRef.current = currentY;
      } else if (delta < -4) {
        setHeaderHidden(false);
        lastScrollYRef.current = currentY;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateHeaderVisibility);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [mobileOpen, openDropdown, pinnedDropdown]);

  useEffect(() => {
    if (!mobileOpen) return;

    let touchStartY = 0;

    const shouldBlockDrawerScroll = (drawer, deltaY) => {
      if (!drawer) return true;
      const canScroll = drawer.scrollHeight > drawer.clientHeight;
      if (!canScroll) return true;
      if (deltaY < 0 && drawer.scrollTop <= 0) return true;
      if (deltaY > 0 && drawer.scrollTop + drawer.clientHeight >= drawer.scrollHeight - 1) return true;
      return false;
    };

    const onWheel = (e) => {
      const drawer = document.getElementById('mobile-nav-drawer');
      if (!drawer || !drawer.contains(e.target)) {
        e.preventDefault();
        return;
      }
      if (shouldBlockDrawerScroll(drawer, e.deltaY)) {
        e.preventDefault();
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      const drawer = document.getElementById('mobile-nav-drawer');
      if (!drawer || !drawer.contains(e.target)) {
        e.preventDefault();
        return;
      }
      if (e.touches.length === 1) {
        const deltaY = touchStartY - e.touches[0].clientY;
        if (shouldBlockDrawerScroll(drawer, deltaY)) {
          e.preventDefault();
        }
      }
    };

    const onResize = () => {
      if (window.innerWidth > 1024) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('wheel', onWheel, { passive: false });
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      document.removeEventListener('wheel', onWheel);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onDocClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setMobileOpen(false);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        const wasMobile = mobileOpen;
        setOpenDropdown(null);
        setPinnedDropdown(null);
        setMobileOpen(false);
        if (wasMobile) mobileBtnRef.current?.focus();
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
    <header className={`site-header${headerHidden ? ' site-header--hidden' : ''}`} ref={navRef}>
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
            <BrandLogo variation="horizontal" variant="dark" height={48} />
          </Link>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="nav-list">
              {NAV_ITEMS.map((item) =>
                item.children ? (
                  <li
                    key={item.id}
                    className="nav-item"
                    onMouseEnter={() => {
                      clearCloseTimer();
                      if (window.matchMedia('(hover: hover)').matches && !pinnedDropdown) {
                        setOpenDropdown(item.id);
                      }
                    }}
                    onMouseLeave={() => {
                      if (window.matchMedia('(hover: hover)').matches && pinnedDropdown !== item.id) {
                        clearCloseTimer();
                        closeTimerRef.current = setTimeout(() => {
                          setOpenDropdown((curr) => (curr === item.id ? null : curr));
                        }, 140);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className="nav-trigger"
                      aria-expanded={openDropdown === item.id}
                      aria-controls={`dd-${item.id}`}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowDown') {
                          e.preventDefault();
                          setPinnedDropdown(item.id);
                          setOpenDropdown(item.id);
                          requestAnimationFrame(() => {
                            document.querySelector(`#dd-${item.id} a`)?.focus();
                          });
                        }
                      }}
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
              ref={mobileBtnRef}
              type="button"
              className={`mobile-menu-btn${mobileOpen ? ' is-open' : ''}`}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="hamburger-lines" aria-hidden="true">
                <span className="hamburger-bar" />
                <span className="hamburger-bar" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Drawer */}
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
                      aria-expanded={mobileExpanded === item.id}
                      onClick={() =>
                        setMobileExpanded((prev) => (prev === item.id ? null : item.id))
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={17}
                        aria-hidden="true"
                        style={{
                          transform: mobileExpanded === item.id ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 180ms ease',
                        }}
                      />
                    </button>
                    {mobileExpanded === item.id && (
                      <ul className="mobile-sublist">
                        {item.children.map((sub) => (
                          <li key={sub.label}>
                            <Link to={sub.to} onClick={() => setMobileOpen(false)}>
                              {sub.label}
                            </Link>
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
                      onClick={() => setMobileOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>
        </nav>
      )}
    </header>
  );
}
