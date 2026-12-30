import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { SiteDataProvider } from './context/SiteDataContext';
import Header from './components/Header';
import Footer from './components/Footer';
import DialogModals from './components/DialogModals';
import FloatingWidgets from './components/FloatingWidgets';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import ExamDetailPage from './pages/ExamDetailPage';
import ProductsPage from './pages/ProductsPage';
import ResultsPage from './pages/ResultsPage';
import ScholarshipPage from './pages/ScholarshipPage';
import MegaTestPage from './pages/MegaTestPage';
import EnquiryWizardPage from './pages/EnquiryWizardPage';
import ContactPage from './pages/ContactPage';
import { StudentCornerPage, StudentLoginPage } from './pages/StudentCornerPage';
import { BlogPage, CareersPage, FaqsPage, GalleryPage, LegalPage, NotFoundPage } from './pages/CommunityPages';

const ROUTE_TITLES = {
  '/': 'The Prime Classes — Sainik School, RMS, RIMC & Navodaya Coaching in Gwalior',
  '/about-us': 'About Us | The Prime Classes Gwalior',
  '/our-course': 'Courses & Batches | The Prime Classes Gwalior',
  '/services': 'Our Services | The Prime Classes Gwalior',
  '/rimc-coaching-in-gwalior': 'RIMC Coaching in Gwalior | The Prime Classes',
  '/rms-coaching-in-gwalior': 'RMS Coaching in Gwalior | The Prime Classes',
  '/sainik-school-coaching-in-gwalior': 'Sainik School (AISSEE) Coaching in Gwalior | The Prime Classes',
  '/nda-foundation-coaching-in-gwalior': 'NDA Foundation Coaching in Gwalior | The Prime Classes',
  '/aarambh-2-0-sainik-school-rms-prep': 'Aarambh 2.0 Batch (Class 6) | The Prime Classes',
  '/aaveg-batch-class-9-sainik-school-rms-prep': 'Aaveg Batch (Class 9) | The Prime Classes',
  '/navodaya-class-6-foundation-course-jnvst-prep': 'Navodaya Class 6 Foundation (JNVST) | The Prime Classes',
  '/our-products': 'Books & Study Material | The Prime Classes',
  '/testimonials': 'Verified Results & Testimonials | The Prime Classes',
  '/scholarship': 'Scholarship Registration | The Prime Classes',
  '/mega-scholarship-test-2027': 'Mega Scholarship Test 2027 | The Prime Classes',
  '/enquiry': 'Admission Enquiry | The Prime Classes',
  '/contact': 'Contact Us | The Prime Classes Gwalior',
  '/student-corner': 'Student Corner | The Prime Classes',
  '/student-login': 'Student Login | The Prime Classes',
  '/category/blog': 'Blog & Exam Guides | The Prime Classes',
  '/our-gallery': 'Campus Gallery | The Prime Classes',
  '/career': 'Careers | The Prime Classes Gwalior',
  '/faqs': 'Frequently Asked Questions | The Prime Classes',
  '/privacy-policy': 'Privacy Policy | The Prime Classes',
  '/terms-conditions': 'Terms & Conditions | The Prime Classes',
  '/404': 'Page Not Found | The Prime Classes',
};

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] || 'Page Not Found | The Prime Classes';
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <SiteDataProvider>
      <BrowserRouter>
        <ScrollManager />
        <Header />
        <main id="main-content" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/our-course" element={<CoursesPage />} />
            <Route path="/courses" element={<Navigate to="/our-course" replace />} />
            <Route path="/services" element={<ExamDetailPage kind="services" />} />

            {/* Exam & Batch Detail Pages */}
            <Route path="/rimc-coaching-in-gwalior" element={<ExamDetailPage kind="rimc" />} />
            <Route path="/rms-coaching-in-gwalior" element={<ExamDetailPage kind="rms" />} />
            <Route path="/sainik-school-coaching-in-gwalior" element={<ExamDetailPage kind="sainik" />} />
            <Route path="/nda-foundation-coaching-in-gwalior" element={<ExamDetailPage kind="nda" />} />
            <Route path="/aarambh-2-0-sainik-school-rms-prep" element={<ExamDetailPage kind="aarambh" />} />
            <Route path="/aaveg-batch-class-9-sainik-school-rms-prep" element={<ExamDetailPage kind="aaveg" />} />
            <Route path="/navodaya-class-6-foundation-course-jnvst-prep" element={<ExamDetailPage kind="navodaya" />} />

            <Route path="/our-products" element={<ProductsPage />} />
            <Route path="/testimonials" element={<ResultsPage />} />
            <Route path="/results" element={<Navigate to="/testimonials" replace />} />

            <Route path="/scholarship" element={<ScholarshipPage />} />
            <Route path="/scholorship-form" element={<Navigate to="/scholarship" replace />} />
            <Route path="/sainik-rms-discount" element={<Navigate to="/scholarship" replace />} />
            <Route path="/mega-scholarship-test-2027" element={<MegaTestPage />} />

            <Route path="/enquiry" element={<EnquiryWizardPage />} />
            <Route path="/contact" element={<ContactPage />} />

            <Route path="/student-corner" element={<StudentCornerPage />} />
            <Route path="/student-login" element={<StudentLoginPage />} />

            <Route path="/category/blog" element={<BlogPage />} />
            <Route path="/blog" element={<Navigate to="/category/blog" replace />} />
            <Route path="/our-gallery" element={<GalleryPage />} />
            <Route path="/career" element={<CareersPage />} />
            <Route path="/faqs" element={<FaqsPage />} />

            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms-conditions" element={<LegalPage type="terms" />} />
            <Route path="/404" element={<NotFoundPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <DialogModals />
        <FloatingWidgets />
      </BrowserRouter>
    </SiteDataProvider>
  );
}
