import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap, MessageCircle, Smartphone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const EXAM_CONTENT = {
  rimc: {
    badge: 'RIMC Dehradun',
    title: 'RIMC Coaching in Gwalior & Online',
    subtitle: 'Descriptive Maths, English writing, GK & Viva-Voce mentoring for Class 6th, 7th & 8th.',
    image: '/images/exam-rimc-cadet.jpg',
    stat: '2 Verified Selections (2025–26)',
    features: [
      'Step-by-step descriptive Mathematics answer writing practice',
      'Hand-checked weekly English essays, comprehension & grammar',
      'Defence current affairs, static GK & Science modules',
      '1-on-1 mock Viva-Voce interview board training',
    ],
    pattern: [
      ['Mathematics', '200 Marks', 'Descriptive Written (Min 50% qualifying)'],
      ['English', '125 Marks', 'Descriptive Essay, Grammar & Comprehension'],
      ['General Knowledge', '75 Marks', 'Objective & Short Notes'],
      ['Viva-Voce (Interview)', '50 Marks', 'Personality, Communication & Confidence'],
    ],
  },
  rms: {
    badge: 'Rashtriya Military School',
    title: 'RMS-CET Coaching (Class 6 & Class 9)',
    subtitle: '87 verified RMS selections (2020–26) across Chail, Ajmer, Belgaum, Bengaluru & Dholpur.',
    image: '/images/exam-rms-cadet.jpg',
    stat: '87 Selections (2020–26)',
    features: [
      'Complete RMS-CET written syllabus with weekly OMR mocks',
      'English qualifying clarity + high-scoring Maths, GK & Intelligence',
      'Mock interviews conducted by experienced defence mentors',
      'Brahmastra RMS model paper sets and 11-year solved PYQs',
    ],
    pattern: [
      ['English (Class 6 Qualifying)', '50 Marks', 'Must qualify (not added in Class 6 merit)'],
      ['General Knowledge', '50 Marks', 'Defence, History, Geography & Current Events'],
      ['Intelligence Test', '50 Marks', 'Verbal & Non-Verbal Reasoning'],
      ['Mathematics', '50 Marks', 'High-speed Arithmetic & Word Problems'],
    ],
  },
  sainik: {
    badge: 'Sainik School (AISSEE)',
    title: 'Sainik School (AISSEE) Coaching',
    subtitle: '575 verified AISSEE selections (2020–26) with Brahmastra books & timed OMR drills.',
    image: '/images/exam-sainik-cadet.jpg',
    stat: '575 Selections (2020–26)',
    features: [
      'Aligned strictly to the latest NTA AISSEE blueprint (Class 6 & 9)',
      '100 Sainik School selections achieved in 2026 alone',
      'Complete Brahmastra bilingual modules & 20-set model paper books',
      'Post-result e-counselling guidance for Sainik School allocation',
    ],
    pattern: [
      ['Mathematics', '150 / 200 Marks', '50 Questions (3 marks each in Class 6 / 4 in Class 9)'],
      ['Intelligence', '50 Marks', '25 Questions — Logical & Visual Reasoning'],
      ['Language (English/Hindi)', '50 Marks', '25 Questions — Grammar & Reading'],
      ['General Knowledge / Science+SST', '50 / 100 Marks', 'No negative marking'],
    ],
  },
  nda: {
    badge: 'Officer Track',
    title: 'NDA Foundation Coaching (Class 9th & 10th)',
    subtitle: 'Strong academic board foundation blended with early NDA Maths, GAT, English & physical discipline.',
    image: '/images/campus-fitness-drill.jpg',
    stat: 'Class 9th & 10th Track',
    features: [
      'Class 9–10 Mathematics & Science mastery bridged to NDA level',
      'Daily physical fitness awareness & officer-like discipline habits',
      'Spoken English, group discussions & SSB confidence building',
      'Individual academic + personality mentorship',
    ],
    pattern: [
      ['Foundation Mathematics', 'Core', 'Algebra, Trigonometry, Geometry & Mental Speed'],
      ['General Ability (GAT Base)', 'Core', 'English, Science, History & Geography'],
      ['SSB & Leadership Drills', 'Weekly', 'Spoken fluency, GD & teamwork'],
      ['Board Excellence', 'Ongoing', 'NCERT strong scoring support'],
    ],
  },
  aarambh: {
    badge: 'Online Flagship • Class 6th',
    title: 'Aarambh 2.0 — Sainik School & RMS Online Batch',
    subtitle: 'Live interactive classes, HD recordings, weekly online tests & complete study PDFs on our official app.',
    image: '/images/hero-inset-classroom.jpg',
    stat: 'Live + Recorded Batch',
    features: [
      'Daily live interactive lectures with unlimited revision recordings',
      'Structured PDF notes, DPPs & previous year paper solutions',
      'Weekly Pariksha Test Series mock tests with instant ranking',
      'Dedicated doubt support and parent progress communication',
    ],
    pattern: [
      ['Mode', 'Online Live + Recorded', 'Accessible via Official Android App & Web Store'],
      ['Target Exams', 'AISSEE & RMS-CET', 'Class 6th Entry'],
      ['Study Material', 'PDF + Optional Brahmastra', 'Order printed books via Amazon/Flipkart'],
      ['Language', 'Hindi & English (Bilingual)', 'Crystal-clear concept delivery'],
    ],
  },
  aaveg: {
    badge: 'Senior Online • Class 9th',
    title: 'Aaveg Batch — Class 9th Sainik School & RMS',
    subtitle: 'High-rigour online preparation across Maths, Science, English, Social Studies & Intelligence.',
    image: '/images/exam-omr-session.jpg',
    stat: 'Class 9th Lateral Entry',
    features: [
      'Complete NCERT+ syllabus coverage for AISSEE & RMS-CET Class 9',
      'Topic-wise test drills & full-length timed mock exams',
      'Shortcut methods to manage high-volume Class 9 calculations',
      'Senior subject specialists with proven rank track record',
    ],
    pattern: [
      ['Mode', 'Online Live + Recorded', 'Official Prime Classes App'],
      ['Subjects', '5 Core Subjects', 'Maths, Science, English, SST & Intelligence'],
      ['Testing', 'Weekly Online Tests', 'Instant error analysis & rank sheet'],
      ['Support', 'Direct Doubt Desk', 'Call / WhatsApp mentoring'],
    ],
  },
  navodaya: {
    badge: 'JNVST Foundation',
    title: 'Navodaya Vidyalaya (JNVST) Course',
    subtitle: 'Mental Ability visual reasoning, Arithmetic & Language mastery for Class 6th & 9th JNVST.',
    image: '/images/exam-navodaya-student.jpg',
    stat: '75% Rural Quota Focus',
    features: [
      'Intensive 40-question non-verbal Mental Ability figure training',
      'Arithmetic concepts & timed calculation shortcuts',
      'Hindi & English comprehension passage accuracy drills',
      'Full JNVST mock tests with district-level selection guidance',
    ],
    pattern: [
      ['Mental Ability Test', '40 Questions / 50 Marks', 'Figure matching, folding, mirror images'],
      ['Arithmetic Test', '20 Questions / 25 Marks', 'Core numeracy & word problems'],
      ['Language Test', '20 Questions / 25 Marks', 'Reading comprehension passages'],
      ['Duration', '2 Hours', 'Total 100 Marks · Objective'],
    ],
  },
  services: {
    badge: 'Our Services',
    title: 'Complete Defence Entrance Coaching Services',
    subtitle: 'End-to-end preparation from Foundation (Class 1–4) to AISSEE, RMS, RIMC, JNVST & NDA Foundation.',
    image: '/images/faq-campus-building.jpg',
    stat: 'Est. 31 Aug 2016',
    features: [
      'Gwalior Offline Campus classrooms with small focused batch sizes',
      'Pan-India Live & Recorded App Batches + Pariksha Test Series',
      'Brahmastra printed books, PYQ archives & model paper publishing',
      'Interview/Viva-Voce grooming & parent counselling desk',
    ],
    pattern: [
      ['Sainik School (AISSEE)', 'Class 6 & 9', '575 Selections (2020–26)'],
      ['Rashtriya Military School', 'Class 6 & 9', '87 Selections (2020–26)'],
      ['RIMC Dehradun', 'Class 6–8 Prep', '2 Selections (2025–26)'],
      ['Navodaya Vidyalaya', 'Class 6 & 9', 'JNVST Bilingual Batches'],
    ],
  },
};

export default function ExamDetailPage({ kind = 'sainik' }) {
  const { data } = useSiteData();
  const c = EXAM_CONTENT[kind] || EXAM_CONTENT.sainik;

  return (
    <>
      <section className="page-hero">
        <div className="container grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
          <div>
            <div className="breadcrumbs">
              <Link to="/">Home</Link> <span>›</span> <Link to="/our-course">Courses</Link> <span>›</span> <span>{c.badge}</span>
            </div>
            <span className="kicker">{c.stat}</span>
            <h1>{c.title}</h1>
            <p>{c.subtitle}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}>
              <Link to="/scholarship" className="btn btn-gold">
                <GraduationCap size={17} aria-hidden="true" />
                <span>Apply for Scholarship</span>
              </Link>
              <Link to="/enquiry" className="btn btn-outline-light">
                <span>Admission Enquiry</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div style={{ borderRadius: 'var(--r-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-navy)', aspectRatio: '4/3' }}>
            <img src={c.image} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
          <div className="card">
            <span className="kicker">Programme Highlights</span>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.45rem' }}>What Students Receive</h2>
            <ul className="check-list">
              {c.features.map((f) => (
                <li key={f}>
                  <CheckCircle2 size={18} style={{ color: 'var(--teal-600)', flexShrink: 0, marginTop: 2 }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <a
                href={`https://wa.me/918982376216?text=${encodeURIComponent(`I want batch details for ${c.title}`)}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-emerald btn-sm"
              >
                <MessageCircle size={15} aria-hidden="true" />
                <span>WhatsApp Admissions</span>
              </a>
              <a href={data?.meta?.webStoreUrl || 'https://iaoxy.courses.store/'} target="_blank" rel="noreferrer" className="btn btn-navy btn-sm">
                <Smartphone size={15} aria-hidden="true" />
                <span>Open App Store</span>
              </a>
            </div>
          </div>

          <div>
            <span className="kicker">Exam / Batch Overview</span>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.45rem' }}>Structure &amp; Pattern</h2>
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Section / Aspect</th>
                    <th>Weightage / Mode</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {c.pattern.map((row) => (
                    <tr key={row[0]}>
                      <td style={{ fontWeight: 700, color: 'var(--navy-950)' }}>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
