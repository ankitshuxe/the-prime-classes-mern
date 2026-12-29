import mongoose from 'mongoose';

const CourseSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: { type: String, enum: ['offline', 'online', 'test-series'], required: true },
    examTags: [String],
    classes: String,
    modeLabel: String,
    subtitle: String,
    description: String,
    highlights: [String],
    badge: String,
    detailPath: String,
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    channel: { type: String, enum: ['featured', 'merchandise', 'flipkart', 'amazon'], required: true },
    exam: String,
    type: String,
    price: Number,
    mrp: Number,
    categoryLabel: String,
    image: String,
    description: String,
    orderUrl: String,
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const VideoTestimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    year: String,
    achievement: { type: String, required: true },
    examGroup: { type: String, enum: ['RMS', 'Sainik School', 'RIMC'], required: true },
    youtubeId: { type: String, required: true, unique: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ReviewSchema = new mongoose.Schema(
  {
    author: { type: String, required: true },
    role: String,
    rating: { type: Number, default: 5 },
    text: { type: String, required: true },
    date: String,
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const NoticeSchema = new mongoose.Schema(
  {
    badge: String,
    title: { type: String, required: true },
    ctaLabel: String,
    href: String,
    date: String,
    urgent: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const BlogPostSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    date: String,
    category: String,
    excerpt: String,
    readTime: String,
    content: [String],
    image: String,
  },
  { timestamps: true }
);

const FaqSchema = new mongoose.Schema(
  {
    question: { type: String, required: true },
    answer: { type: String, required: true },
    language: { type: String, enum: ['en', 'hi'], default: 'en' },
    page: { type: String, enum: ['general', 'about', 'scholarship', 'mega-test'], default: 'general' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const EnquirySchema = new mongoose.Schema(
  {
    source: { type: String, enum: ['wizard', 'contact', 'course', 'chat'], default: 'wizard' },
    referenceId: { type: String, required: true, unique: true },
    studentName: String,
    parentName: String,
    phone: { type: String, required: true },
    email: String,
    currentClass: String,
    targetExam: String,
    mode: String,
    course: String,
    pincode: String,
    city: String,
    address: String,
    subject: String,
    message: String,
    enquiryAck: { type: Boolean, default: true },
    commsConsent: { type: Boolean, default: false },
    status: { type: String, default: 'New' },
  },
  { timestamps: true }
);

const ScholarshipSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ['mega-2027', 'regular'], required: true },
    registrationId: { type: String, required: true, unique: true },
    studentName: { type: String, required: true },
    parentName: { type: String, required: true },
    phone: { type: String, required: true },
    currentClass: { type: String, required: true },
    targetExam: String,
    schoolName: String,
    city: String,
    mode: String,
    defenceFamily: String,
    preferredLanguage: String,
    message: String,
    consent: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const NewsletterSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

const OrderEnquirySchema = new mongoose.Schema(
  {
    orderRef: { type: String, required: true, unique: true },
    productSku: String,
    productTitle: { type: String, required: true },
    quantity: { type: Number, default: 1 },
    price: Number,
    customerName: { type: String, required: true },
    phone: { type: String, required: true },
    city: String,
  },
  { timestamps: true }
);

const CareerApplicationSchema = new mongoose.Schema(
  {
    applicationId: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    experience: String,
    message: String,
  },
  { timestamps: true }
);

export const Course = mongoose.models.Course || mongoose.model('Course', CourseSchema);
export const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
export const VideoTestimonial = mongoose.models.VideoTestimonial || mongoose.model('VideoTestimonial', VideoTestimonialSchema);
export const Review = mongoose.models.Review || mongoose.model('Review', ReviewSchema);
export const Notice = mongoose.models.Notice || mongoose.model('Notice', NoticeSchema);
export const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema);
export const Faq = mongoose.models.Faq || mongoose.model('Faq', FaqSchema);
export const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
export const Scholarship = mongoose.models.Scholarship || mongoose.model('Scholarship', ScholarshipSchema);
export const Newsletter = mongoose.models.Newsletter || mongoose.model('Newsletter', NewsletterSchema);
export const OrderEnquiry = mongoose.models.OrderEnquiry || mongoose.model('OrderEnquiry', OrderEnquirySchema);
export const CareerApplication = mongoose.models.CareerApplication || mongoose.model('CareerApplication', CareerApplicationSchema);
