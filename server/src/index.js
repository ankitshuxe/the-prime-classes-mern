import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { connectDB, getDBStatus } from './config/db.js';
import { seedDatabase } from './seed.js';
import {
  Course,
  Product,
  VideoTestimonial,
  Review,
  Notice,
  BlogPost,
  Faq,
  Enquiry,
  Scholarship,
  Newsletter,
  OrderEnquiry,
  CareerApplication,
} from './models/index.js';
import {
  SITE_META,
  SELECTIONS_GROWTH,
  TARGET_EXAMS,
  COURSES,
  PRODUCTS,
  VIDEO_TESTIMONIALS,
  REVIEWS,
  NOTICES,
  BLOG_POSTS,
  FAQS,
  STUDENT_CORNER,
  GALLERY_ITEMS,
  HIGHLIGHT_SLIDES,
  CAREERS_DEPARTMENTS,
  PINCODE_MAP,
} from './data/seedData.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// In-memory fallback arrays if MongoDB is temporarily offline
const fallbackStore = {
  enquiries: [],
  scholarships: [],
  newsletters: [],
  orders: [],
  applications: [],
};

app.use(cors());
app.use(express.json({ limit: '1mb' }));

function makeRef(prefix) {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    stack: 'MERN (MongoDB + Express + React + Node.js)',
    mongoConnected: getDBStatus(),
    timestamp: new Date().toISOString(),
  });
});

// Unified site bootstrap data
app.get('/api/site-data', async (_req, res) => {
  try {
    const dbUp = getDBStatus();
    const notices = dbUp ? await Notice.find().sort({ order: 1 }).lean() : NOTICES;
    const reviews = dbUp ? await Review.find().sort({ featured: -1 }).lean() : REVIEWS;
    const faqs = dbUp ? await Faq.find().sort({ order: 1 }).lean() : FAQS;
    const videos = dbUp ? await VideoTestimonial.find().sort({ order: 1 }).lean() : VIDEO_TESTIMONIALS;

    res.json({
      meta: SITE_META,
      selectionsGrowth: SELECTIONS_GROWTH,
      targetExams: TARGET_EXAMS,
      notices,
      reviews,
      faqs,
      videos,
      highlightSlides: HIGHLIGHT_SLIDES,
      studentCorner: STUDENT_CORNER,
      gallery: GALLERY_ITEMS,
      careers: CAREERS_DEPARTMENTS,
      mongoConnected: dbUp,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load site data', detail: err.message });
  }
});

// Courses
app.get('/api/courses', async (req, res) => {
  try {
    const { category, exam } = req.query;
    const dbUp = getDBStatus();
    let list = dbUp ? await Course.find().sort({ order: 1 }).lean() : [...COURSES];

    if (category && category !== 'all') {
      list = list.filter((c) => c.category === category);
    }
    if (exam && exam !== 'all') {
      list = list.filter((c) =>
        (c.examTags || []).some((t) => t.toLowerCase().includes(String(exam).toLowerCase()))
      );
    }
    res.json({ courses: list });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load courses' });
  }
});

// Results & Video Testimonials
app.get('/api/results', async (req, res) => {
  try {
    const { examGroup } = req.query;
    const dbUp = getDBStatus();
    let videos = dbUp ? await VideoTestimonial.find().sort({ order: 1 }).lean() : [...VIDEO_TESTIMONIALS];
    const reviews = dbUp ? await Review.find().lean() : REVIEWS;

    if (examGroup && examGroup !== 'All') {
      videos = videos.filter((v) => v.examGroup === examGroup);
    }
    res.json({
      summary: {
        totalTenYears: '1000+',
        total2020To2026: 664,
        sainik2020To2026: 575,
        rms2020To2026: 87,
        rimc2025To2026: 2,
        videoCountLabel: 79,
        rmsVideoCountLabel: 45,
        sainikVideoCountLabel: 33,
      },
      selectionsGrowth: SELECTIONS_GROWTH,
      videos,
      reviews,
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load results' });
  }
});

// Products (with 2-step exam + type filtering)
app.get('/api/products', async (req, res) => {
  try {
    const { exam, type, channel } = req.query;
    const dbUp = getDBStatus();
    let items = dbUp ? await Product.find().lean() : [...PRODUCTS];

    if (channel && channel !== 'all') {
      items = items.filter((p) => p.channel === channel);
    }
    if (exam && exam !== 'all' && exam !== 'Show All') {
      items = items.filter((p) => p.exam === exam);
    }
    if (type && type !== 'all' && type !== 'All for Selected Exam') {
      items = items.filter((p) => p.type === type);
    }
    res.json({
      products: items,
      catalogueCounts: {
        featured: 6,
        merchandise: 3,
        flipkart: 47,
        amazon: 19,
        amazonAuthorTotal: 56,
      },
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products' });
  }
});

// Blog
app.get('/api/blog', async (_req, res) => {
  try {
    const dbUp = getDBStatus();
    const posts = dbUp ? await BlogPost.find().lean() : BLOG_POSTS;
    res.json({ posts });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load blog posts' });
  }
});

app.get('/api/blog/:slug', async (req, res) => {
  try {
    const dbUp = getDBStatus();
    const post = dbUp
      ? await BlogPost.findOne({ slug: req.params.slug }).lean()
      : BLOG_POSTS.find((p) => p.slug === req.params.slug);
    if (!post) return res.status(404).json({ error: 'Article not found' });
    res.json({ post });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load article' });
  }
});

// FAQs
app.get('/api/faqs', async (req, res) => {
  try {
    const { lang } = req.query;
    const dbUp = getDBStatus();
    let list = dbUp ? await Faq.find().sort({ order: 1 }).lean() : [...FAQS];
    if (lang === 'en' || lang === 'hi') {
      list = list.filter((f) => f.language === lang);
    }
    res.json({ faqs: list });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load FAQs' });
  }
});

// Pincode Lookup for Enquiry Step 2
app.get('/api/pincode/:pin', (req, res) => {
  const pin = String(req.params.pin || '').trim();
  const city = PINCODE_MAP[pin] || null;
  res.json({ pincode: pin, city });
});

// POST: Admission Enquiry (3-step wizard, Contact page, Chat drawer)
app.post('/api/enquiries', async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.phone || String(body.phone).replace(/\D/g, '').length < 10) {
      return res.status(400).json({ error: 'Please provide a valid 10-digit mobile number.' });
    }
    if (body.source === 'contact' && !body.enquiryAck) {
      return res.status(400).json({ error: 'Please confirm that we may use your contact details to respond.' });
    }

    const record = {
      source: body.source || 'wizard',
      referenceId: makeRef('TPC-ENQ'),
      studentName: body.studentName || '',
      parentName: body.parentName || '',
      phone: String(body.phone).trim(),
      email: body.email || '',
      currentClass: body.currentClass || '',
      targetExam: body.targetExam || '',
      mode: body.mode || '',
      course: body.course || '',
      pincode: body.pincode || '',
      city: body.city || '',
      address: body.address || '',
      subject: body.subject || '',
      message: body.message || '',
      enquiryAck: Boolean(body.enquiryAck ?? true),
      commsConsent: Boolean(body.commsConsent),
      status: 'New',
    };

    if (getDBStatus()) {
      const saved = await Enquiry.create(record);
      return res.status(201).json({ ok: true, enquiry: saved, storedIn: 'MongoDB' });
    }
    fallbackStore.enquiries.unshift({ ...record, createdAt: new Date().toISOString() });
    return res.status(201).json({ ok: true, enquiry: record, storedIn: 'memory' });
  } catch (err) {
    res.status(500).json({ error: 'Could not save enquiry', detail: err.message });
  }
});

// GET: Recent Enquiries count (for verification / transparency)
app.get('/api/enquiries', async (_req, res) => {
  try {
    const items = getDBStatus()
      ? await Enquiry.find().sort({ createdAt: -1 }).limit(20).lean()
      : fallbackStore.enquiries.slice(0, 20);
    res.json({ count: items.length, enquiries: items });
  } catch (err) {
    res.status(500).json({ error: 'Failed to load enquiries' });
  }
});

// POST: Scholarship Registration (Regular & Mega Scholarship Test 2027)
app.post('/api/scholarships', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.studentName || !b.parentName || !b.phone || !b.currentClass) {
      return res.status(400).json({ error: 'Student name, parent name, mobile number, and class are required.' });
    }
    if (String(b.phone).replace(/\D/g, '').length < 10) {
      return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
    }
    if (b.type === 'mega-2027' && !b.consent) {
      return res.status(400).json({ error: 'Please agree to receive test confirmation and result updates.' });
    }

    const prefix = b.type === 'mega-2027' ? 'MST27' : 'SCH27';
    const record = {
      type: b.type === 'mega-2027' ? 'mega-2027' : 'regular',
      registrationId: makeRef(prefix),
      studentName: String(b.studentName).trim(),
      parentName: String(b.parentName).trim(),
      phone: String(b.phone).trim(),
      currentClass: String(b.currentClass).trim(),
      targetExam: b.targetExam || '',
      schoolName: b.schoolName || '',
      city: b.city || '',
      mode: b.mode || 'Offline Gwalior Campus',
      defenceFamily: b.defenceFamily || 'No',
      preferredLanguage: b.preferredLanguage || 'English',
      message: b.message || '',
      consent: Boolean(b.consent ?? true),
    };

    if (getDBStatus()) {
      const saved = await Scholarship.create(record);
      return res.status(201).json({ ok: true, registration: saved, storedIn: 'MongoDB' });
    }
    fallbackStore.scholarships.unshift({ ...record, createdAt: new Date().toISOString() });
    return res.status(201).json({ ok: true, registration: record, storedIn: 'memory' });
  } catch (err) {
    res.status(500).json({ error: 'Could not complete registration', detail: err.message });
  }
});

// POST: Newsletter signup
app.post('/api/newsletter', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (getDBStatus()) {
      await Newsletter.findOneAndUpdate({ email }, { email }, { upsert: true, new: true });
      return res.status(201).json({ ok: true, email, storedIn: 'MongoDB' });
    }
    if (!fallbackStore.newsletters.includes(email)) fallbackStore.newsletters.push(email);
    return res.status(201).json({ ok: true, email, storedIn: 'memory' });
  } catch (err) {
    res.status(500).json({ error: 'Could not subscribe', detail: err.message });
  }
});

// POST: Product / Merchandise order enquiry
app.post('/api/orders', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.productTitle || !b.customerName || !b.phone) {
      return res.status(400).json({ error: 'Name, phone number, and product selection are required.' });
    }
    const record = {
      orderRef: makeRef('TPC-ORD'),
      productSku: b.productSku || '',
      productTitle: b.productTitle,
      quantity: Math.max(1, Number(b.quantity) || 1),
      price: Number(b.price) || 0,
      customerName: String(b.customerName).trim(),
      phone: String(b.phone).trim(),
      city: b.city || '',
    };
    if (getDBStatus()) {
      const saved = await OrderEnquiry.create(record);
      return res.status(201).json({ ok: true, order: saved, storedIn: 'MongoDB' });
    }
    fallbackStore.orders.unshift(record);
    return res.status(201).json({ ok: true, order: record, storedIn: 'memory' });
  } catch (err) {
    res.status(500).json({ error: 'Could not place order enquiry', detail: err.message });
  }
});

// POST: Career application
app.post('/api/applications', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.department || !b.fullName || !b.phone || !b.email) {
      return res.status(400).json({ error: 'All required fields must be filled.' });
    }
    const record = {
      applicationId: makeRef('TPC-JOB'),
      department: b.department,
      fullName: b.fullName,
      phone: b.phone,
      email: b.email,
      experience: b.experience || '',
      message: b.message || '',
    };
    if (getDBStatus()) {
      const saved = await CareerApplication.create(record);
      return res.status(201).json({ ok: true, application: saved, storedIn: 'MongoDB' });
    }
    fallbackStore.applications.unshift(record);
    return res.status(201).json({ ok: true, application: record, storedIn: 'memory' });
  } catch (err) {
    res.status(500).json({ error: 'Could not submit application', detail: err.message });
  }
});

// Serve built React frontend in production
const clientDist = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

async function start() {
  const connected = await connectDB();
  if (connected) {
    await seedDatabase();
  }
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Server] The Prime Classes MERN server running on http://localhost:${PORT}`);
  });
}

start();
