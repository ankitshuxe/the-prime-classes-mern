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
import { BlogPage, CareersPage, FaqsPage, GalleryPage, LegalPage } from './pages/CommunityPages';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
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
        <main id="main-content">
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

            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <DialogModals />
        <FloatingWidgets />
      </BrowserRouter>
    </SiteDataProvider>
  );
}
