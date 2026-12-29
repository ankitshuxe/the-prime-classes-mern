import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Smartphone,
  Youtube,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export default function Footer() {
  const { data } = useSiteData();
  const meta = data?.meta;
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState(null);

  async function handleSubscribe(e) {
    e.preventDefault();
    setSubStatus(null);
    if (!email.trim()) return;
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Could not subscribe');
      setSubStatus({ type: 'ok', text: 'Subscribed to exam alerts & updates!' });
      setEmail('');
    } catch (err) {
      setSubStatus({ type: 'err', text: err.message });
    }
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1 — Brand + Socials + Newsletter (Ref 2 + Ref 3) */}
          <div className="footer-col">
            <Link to="/" className="brand-lockup" style={{ marginBottom: '1rem' }}>
              <span className="brand-crest" aria-hidden="true">
                <Shield size={24} strokeWidth={2.4} />
              </span>
              <span className="brand-text">
                <span className="brand-name">The Prime Classes</span>
                <span className="brand-sub">Est. 31 Aug 2016 · Gwalior</span>
              </span>
            </Link>
            <p style={{ fontSize: '0.88rem', lineHeight: 1.65, margin: '0 0 1rem', maxWidth: '34ch' }}>
              {meta?.tagline ||
                'Premier defence entrance examination coaching institute preparing students for Sainik School (AISSEE), Rashtriya Military School (RMS), RIMC, and Navodaya Vidyalaya entrance examinations.'}
            </p>
            <form className="footer-newsletter" onSubmit={handleSubscribe} aria-label="Exam alerts newsletter">
              <label htmlFor="footer-email" className="sr-only">
                Email address for exam alerts
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email for exam alerts..."
                required
              />
              <button type="submit" className="btn btn-gold btn-sm">
                <span>Join</span>
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            </form>
            {subStatus && (
              <p
                role="status"
                style={{
                  fontSize: '0.78rem',
                  marginTop: '0.45rem',
                  color: subStatus.type === 'ok' ? '#6ee7b7' : '#fca5a5',
                }}
              >
                {subStatus.text}
              </p>
            )}
            <div className="footer-socials" aria-label="Social Channels">
              <a
                className="footer-social-btn"
                href={meta?.socials?.youtube || 'https://www.youtube.com/@theprimeclasses'}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube Channel"
              >
                <Youtube size={18} aria-hidden="true" />
              </a>
              <a
                className="footer-social-btn"
                href={meta?.socials?.facebook || 'https://www.facebook.com/theprimeclassesgwalior/'}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook Page"
              >
                <Facebook size={18} aria-hidden="true" />
              </a>
              <a
                className="footer-social-btn"
                href={meta?.socials?.whatsappChannel || 'https://www.whatsapp.com/channel/0029Va4nZxsGzzKSQaV3v80m'}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Channel"
              >
                <MessageCircle size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about-us">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/our-course">Our Courses</Link></li>
              <li><Link to="/our-products">Our Products</Link></li>
              <li><Link to="/our-gallery">Our Gallery</Link></li>
              <li><Link to="/faqs">FAQs</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 3 — Courses & Batches */}
          <div className="footer-col">
            <h3>Courses &amp; Batches</h3>
            <ul className="footer-links">
              <li><Link to="/aarambh-2-0-sainik-school-rms-prep">Aarambh 2.0 (Class 6th)</Link></li>
              <li><Link to="/aaveg-batch-class-9-sainik-school-rms-prep">Aaveg Batch (Class 9th)</Link></li>
              <li><Link to="/navodaya-class-6-foundation-course-jnvst-prep">Navodaya Class 6th Course</Link></li>
              <li><Link to="/scholarship">RMS &amp; Sainik School Offer</Link></li>
              <li><Link to="/our-course">All Courses Overview</Link></li>
              <li><Link to="/student-corner">Student Corner &amp; PYQs</Link></li>
            </ul>
          </div>

          {/* Column 4 — Admissions & Contact */}
          <div className="footer-col">
            <h3>Admissions &amp; Contact</h3>
            <ul className="footer-links" style={{ marginBottom: '0.9rem' }}>
              <li><Link to="/scholarship">Scholarship Registration</Link></li>
              <li><Link to="/mega-scholarship-test-2027">Mega Scholarship Test 2027</Link></li>
              <li><Link to="/enquiry">Admission Enquiry</Link></li>
            </ul>
            <div className="footer-contact-item">
              <MapPin size={16} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-400)' }} aria-hidden="true" />
              <a href={meta?.mapsUrl || '#'} target="_blank" rel="noreferrer">
                {meta?.address ||
                  'AH-26, Street No. 1, near Laxmi Vatika Gate, Vayu Nagar, Deen Dayal Nagar, Gwalior, MP 474005'}
              </a>
            </div>
            <div className="footer-contact-item">
              <Phone size={15} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-400)' }} aria-hidden="true" />
              <span>
                Phone: <a href="tel:+919009897972">{meta?.phone || '+91 9009897972'}</a>
              </span>
            </div>
            <div className="footer-contact-item">
              <MessageCircle size={15} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-400)' }} aria-hidden="true" />
              <span>
                WhatsApp:{' '}
                <a href="https://wa.me/918982376216" target="_blank" rel="noreferrer">
                  {meta?.whatsapp || '+91 8982376216'}
                </a>
              </span>
            </div>
            <div className="footer-contact-item">
              <Mail size={15} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-400)' }} aria-hidden="true" />
              <a href="mailto:contact@theprimeclasses.com">{meta?.email || 'contact@theprimeclasses.com'}</a>
            </div>
            <div className="footer-contact-item">
              <Clock size={15} style={{ flexShrink: 0, marginTop: 3, color: 'var(--gold-400)' }} aria-hidden="true" />
              <span>{meta?.hours || 'Tuesday – Sunday: 10:00 AM to 7:00 PM (Monday Closed)'}</span>
            </div>
            <a
              href={meta?.playStoreUrl || 'https://play.google.com/store/apps/details?id=co.bolton.iaoxy'}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-light btn-sm"
              style={{ marginTop: '0.5rem' }}
            >
              <Smartphone size={15} aria-hidden="true" />
              <span>Get it on Google Play</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © 2026 The Prime Classes. All Rights Reserved. · Registration No.:{' '}
            <strong style={{ color: '#fff' }}>{meta?.regNo || 'C/1737531'}</strong>
          </div>
          <div className="footer-legal-links">
            <Link to="/our-products">Our Products</Link>
            <Link to="/terms-conditions">Terms &amp; Conditions</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/faqs">Admission FAQs</Link>
            <Link to="/contact">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
