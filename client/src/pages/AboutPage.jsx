import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Compass, HeartHandshake, MapPin, MessageCircle, ShieldCheck, Sparkles, Target } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import SelectionsChart from '../components/SelectionsChart';
import Accordion from '../components/Accordion';

export default function AboutPage() {
  const { data } = useSiteData();
  const meta = data?.meta;
  const reviews = data?.reviews || [];
  const faqs = (data?.faqs || []).filter((f) => f.language === 'en');

  const gallery = [
    { src: '/images/tpc-about-classroom.webp', cap: 'Interactive Classroom Learning' },
    { src: '/images/tpc-about-study-practice.webp', cap: 'Focused Study & Practice Sessions' },
    { src: '/images/tpc-about-campus-achievers.webp', cap: 'Merit & Trophy Achievers' },
    { src: '/images/tpc-about-junior-batch.webp', cap: 'Junior Foundation Batch' },
    { src: '/images/tpc-about-team-group-2.webp', cap: 'Our Faculty & Mentors Team' },
    { src: '/images/tpc-about-workplace.webp', cap: 'Gwalior Campus & Academic Desk' },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/">Home</Link> <span>›</span> <span>About Us</span>
          </div>
          <span className="kicker">10 Years · Founded 31 August 2016</span>
          <h1>
            We Coach for <span className="editorial-italic" style={{ color: 'var(--teal-200)' }}>Defence Entrances</span> Only
          </h1>
          <p>
            Concept clarity instead of rote learning, interactive classrooms, disciplined routines, and
            officer-like character building for India’s brightest young aspirants.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginTop: '1.5rem' }}>
            <a
              href="https://wa.me/918982376216?text=I%20would%20like%20to%20book%20a%20Free%20Demo%20Class%20at%20The%20Prime%20Classes."
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
            >
              Book a Free Demo Class
            </a>
            <a href="https://wa.me/918982376216" target="_blank" rel="noreferrer" className="btn btn-outline-light">
              <MessageCircle size={17} aria-hidden="true" />
              <span>WhatsApp: +91 89823 76216</span>
            </a>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '-1.75rem', position: 'relative', zIndex: 4 }}>
        <div className="trust-strip" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))' }}>
          {[
            ['4.9★', '841+ Google Reviews'],
            ['664', 'Selections (2020–2026)'],
            ['31 Aug 2016', 'Established'],
            ['C/1737531', 'Registration No.'],
            ['Tue–Sun', '10 AM – 7 PM (Mon Closed)'],
          ].map(([big, label]) => (
            <div className="trust-item" key={label} style={{ flexDirection: 'column', gap: '0.15rem' }}>
              <strong style={{ fontSize: '1.15rem' }}>{big}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Who We Are & Founder Profile */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center', gap: '2.75rem' }}>
          <div>
            <span className="kicker">Who We Are</span>
            <h2 className="section-title">A Fresh Way of Learning at The Prime Classes</h2>
            <p style={{ color: 'var(--ink-secondary)' }}>
              At The Prime Classes, we believe learning should be smart, engaging, and meaningful. Here,
              education goes far beyond old methods — focusing on modern strategies, real understanding,
              and empowering every learner to reach their true potential.
            </p>
            <ul className="check-list" style={{ marginTop: '1rem' }}>
              <li><CheckCircle2 size={18} style={{ color: 'var(--teal-600)' }} /><span>Concept clarity instead of rote learning</span></li>
              <li><CheckCircle2 size={18} style={{ color: 'var(--teal-600)' }} /><span>Interactive classrooms where students learn by doing</span></li>
              <li><CheckCircle2 size={18} style={{ color: 'var(--teal-600)' }} /><span>Human + Digital Monitoring &amp; Scientific Brain Mapping</span></li>
              <li><CheckCircle2 size={18} style={{ color: 'var(--teal-600)' }} /><span>Dedicated mentorship across Maths, English, GK &amp; Science</span></li>
            </ul>
            <div className="card" style={{ marginTop: '1.25rem', background: 'var(--navy-950)', color: '#fff' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.6rem' }}>
                <img
                  src="/images/tpc-about-founder-ck-sir.webp"
                  alt="C.K. Mishra (CK Sir) — Founder & Chief Mentor"
                  style={{ width: 52, height: 52, objectFit: 'cover', objectPosition: 'top center', flexShrink: 0 }}
                />
                <div>
                  <strong style={{ display: 'block', fontSize: '1rem' }}>{meta?.founder?.name || 'C.K. Mishra'} (“CK Sir”)</strong>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gold-400)' }}>Founder &amp; Chief Mentor</span>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(235,242,252,0.88)' }}>
                “{meta?.founder?.quoteEn}”
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            <img
              src="/images/tpc-about-hero-campus.webp"
              alt="The Prime Classes Gwalior Campus"
              style={{ borderRadius: 'var(--r-xl)', width: '100%', aspectRatio: '4/3', objectFit: 'cover', boxShadow: 'var(--shadow-md)' }}
            />
            <img
              src="/images/tpc-about-classroom.webp"
              alt="Classroom mentoring at The Prime Classes"
              style={{ borderRadius: 'var(--r-lg)', width: '100%', aspectRatio: '16/9', objectFit: 'cover', boxShadow: 'var(--shadow-sm)' }}
            />
          </div>
        </div>
      </section>

      {/* Bilingual Vision & Mission */}
      <section className="section section-dark">
        <div className="container grid-2" style={{ gap: '2rem' }}>
          <article className="card" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.14)', color: '#fff' }}>
            <span className="kicker">
              <Target size={15} aria-hidden="true" />
              Our Vision / हमारा विज़न
            </span>
            <p className="hindi-text" style={{ color: 'rgba(238,243,252,0.9)', lineHeight: 1.75 }}>
              'द प्राइम क्लासेस' (The Prime Classes) ग्वालियर का सबसे उत्कृष्ट और भरोसेमंद कोचिंग संस्थान है। हमारा मुख्य
              उद्देश्य देश सेवा के जज़्बे से भरे युवाओं को उनके सपनों की सही उड़ान देना है। हम छात्रों को सैनिक स्कूल, राष्ट्रीय
              मिलिट्री स्कूल (RMS) और राष्ट्रीय इंडियन मिलिट्री कॉलेज (RIMC) जैसी अत्यंत प्रतिस्पर्धी प्रवेश परीक्षाओं के लिए
              तैयार करने में विशेष महारत रखते हैं।
            </p>
            <p className="hindi-text" style={{ color: 'rgba(238,243,252,0.82)', margin: 0, lineHeight: 1.75 }}>
              'द प्राइम क्लासेस' का विज़न सिर्फ परीक्षा पास कराना नहीं है, बल्कि देश को ऐसे होनहार और काबिल सैन्य अधिकारी
              देना है जो भविष्य में भारत माता का नाम रौशन कर सकें। छात्रों की सफलता ही हमारी असली पहचान है।
            </p>
          </article>

          <article className="card" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.14)', color: '#fff' }}>
            <span className="kicker">
              <Compass size={15} aria-hidden="true" />
              Our Mission / हमारा मिशन
            </span>
            <p className="hindi-text" style={{ color: 'rgba(238,243,252,0.9)', lineHeight: 1.75 }}>
              'द प्राइम क्लासेस' का मुख्य मिशन एक ऐसा उत्कृष्ट और अनुशासित माहौल तैयार करना है, जहाँ हर छात्र अपने उज्ज्वल
              भविष्य की ओर मज़बूती से कदम बढ़ा सके। हम सिर्फ किताबी ज्ञान नहीं देते, बल्कि बच्चों को व्यक्तिगत रूप से इतना मज़बूत
              बनाते हैं कि वे भविष्य की हर चुनौती का आत्मविश्वास के साथ सामना कर सकें।
            </p>
            <p className="hindi-text" style={{ color: 'rgba(238,243,252,0.82)', margin: 0, lineHeight: 1.75 }}>
              हम मानते हैं कि हर बच्चा खास है, और 'द प्राइम क्लासेस' में हमारा हर प्रयास उन्हें एक साधारण छात्र से एक असाधारण
              लीडर (Leader) बनाने की दिशा में उठाया गया कदम है।
            </p>
          </article>
        </div>
      </section>

      {/* Core Values & Campus Life */}
      <section className="section">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Beyond The Books</span>
            <h2 className="section-title">Our Core Values &amp; Student Life</h2>
          </div>
          <div className="why-grid">
            {[
              { icon: Sparkles, title: 'Learning & Fun', desc: 'Joyful, creative classrooms and engaging activities that inspire curiosity and growth.' },
              { icon: Award, title: 'Great Teachers', desc: 'Subject specialists mentoring Mathematics, Reasoning, English, GK & Science with warmth.' },
              { icon: HeartHandshake, title: 'High Quality Care', desc: 'Nurturing environment where every student feels valued, confident, and closely supported.' },
              { icon: ShieldCheck, title: 'Sports, Fitness & Fast Support', desc: 'Physical strength, discipline, arts & clubs, and prompt parent doubt resolution.' },
            ].map((v, i) => (
              <div className={`why-card ${i === 1 ? 'featured' : ''}`} key={v.title}>
                <div className="why-icon-ring"><v.icon size={26} /></div>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inside Our Gwalior Campus */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header-center">
            <span className="kicker">Inside Our Gwalior Campus &amp; Team</span>
            <h2 className="section-title">Life at The Prime Classes</h2>
          </div>
          <div className="grid-3">
            {gallery.map((g) => (
              <figure key={g.cap} style={{ margin: 0, background: '#fff', borderRadius: 'var(--r-lg)', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <img src={g.src} alt={g.cap} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover' }} loading="lazy" />
                <figcaption style={{ padding: '0.85rem 1rem', fontWeight: 700, fontSize: '0.88rem', color: 'var(--navy-950)' }}>
                  {g.cap}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Growth Chart */}
      <section className="section">
        <div className="container">
          <SelectionsChart rows={data?.selectionsGrowth} title="Results That Parents Can Verify (2020–2026)" />
        </div>
      </section>

      {/* Reviews & FAQs */}
      <section className="section section-alt">
        <div className="container">
          <div className="reviews-grid" style={{ marginBottom: '3.5rem' }}>
            {reviews.slice(0, 3).map((rev, i) => (
              <article key={rev.author} className={`review-card ${i === 0 ? 'featured' : ''}`}>
                <div>
                  <div className="review-stars">★★★★★</div>
                  <p style={{ marginTop: '0.75rem' }}>“{rev.text}”</p>
                </div>
                <strong style={{ fontSize: '0.9rem' }}>{rev.author}</strong>
              </article>
            ))}
          </div>

          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '1.9rem' }}>About The Prime Classes FAQs</h2>
              <Accordion items={faqs.slice(0, 6)} />
            </div>
            <div className="card">
              <span className="kicker">
                <MapPin size={14} aria-hidden="true" />
                Visit Our Gwalior Campus
              </span>
              <h3 style={{ margin: '0 0 0.5rem' }}>Book a Free Demo Class This Week</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                {meta?.address}
              </p>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                Hours: {meta?.hours}<br />
                Phone: {meta?.phone} · WhatsApp: {meta?.whatsapp}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginTop: '1rem' }}>
                <Link to="/enquiry" className="btn btn-navy btn-sm">Admission Enquiry</Link>
                <a href={meta?.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  Open Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
