import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import {
  Course,
  Product,
  VideoTestimonial,
  Review,
  Notice,
  BlogPost,
  Faq,
} from './models/index.js';
import {
  COURSES,
  PRODUCTS,
  VIDEO_TESTIMONIALS,
  REVIEWS,
  NOTICES,
  BLOG_POSTS,
  FAQS,
} from './data/seedData.js';

dotenv.config();

export async function seedDatabase({ force = false } = {}) {
  const courseCount = await Course.countDocuments();
  if (force || courseCount === 0) {
    await Course.deleteMany({});
    await Course.insertMany(COURSES);
  }

  const productCount = await Product.countDocuments();
  if (force || productCount === 0) {
    await Product.deleteMany({});
    await Product.insertMany(PRODUCTS);
  }

  const videoCount = await VideoTestimonial.countDocuments();
  if (force || videoCount === 0) {
    await VideoTestimonial.deleteMany({});
    await VideoTestimonial.insertMany(VIDEO_TESTIMONIALS);
  }

  const reviewCount = await Review.countDocuments();
  if (force || reviewCount === 0) {
    await Review.deleteMany({});
    await Review.insertMany(REVIEWS);
  }

  const noticeCount = await Notice.countDocuments();
  if (force || noticeCount === 0) {
    await Notice.deleteMany({});
    await Notice.insertMany(NOTICES);
  }

  const blogCount = await BlogPost.countDocuments();
  if (force || blogCount === 0) {
    await BlogPost.deleteMany({});
    await BlogPost.insertMany(BLOG_POSTS);
  }

  const faqCount = await Faq.countDocuments();
  if (force || faqCount === 0) {
    await Faq.deleteMany({});
    await Faq.insertMany(FAQS);
  }

  console.log('[Seed] MongoDB collections ready.');
}

// Allow running directly via `npm run seed`
const isDirect = process.argv[1] && process.argv[1].endsWith('seed.js');
if (isDirect) {
  connectDB().then(async (connected) => {
    if (!connected) {
      console.error('Cannot seed: MongoDB is not connected.');
      process.exit(1);
    }
    await seedDatabase({ force: true });
    process.exit(0);
  });
}
