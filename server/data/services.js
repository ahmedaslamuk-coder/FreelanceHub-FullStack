// services.js - static data for our gigs
// using in-memory array so no db needed

let services = [
  {
    id: 1,
    title: "Professional Logo Design",
    category: "Design",
    price: 25,
    rating: 4.8,
    seller: "ahmi_designs",
    description: "I will design a modern, unique logo for your brand. Includes 3 concepts, unlimited revisions, and all source files.",
    deliveryTime: "3 days",
    reviews: 142,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&q=80"
  },
  {
    id: 2,
    title: "Full Stack Web Development",
    category: "Programming",
    price: 120,
    rating: 4.9,
    seller: "dev_hassan",
    description: "I will build a complete web application using React, Node.js, and MongoDB. Responsive and clean code guaranteed.",
    deliveryTime: "7 days",
    reviews: 89,
    image: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=400&q=80"
  },
  {
    id: 3,
    title: "Social Media Marketing",
    category: "Marketing",
    price: 45,
    rating: 4.6,
    seller: "zara_growth",
    description: "I will manage and grow your social media presence on Instagram, Facebook, and TikTok with proven strategies.",
    deliveryTime: "Ongoing",
    reviews: 210,
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&q=80"
  },
  {
    id: 4,
    title: "SEO Optimization",
    category: "Marketing",
    price: 60,
    rating: 4.7,
    seller: "seo_pro_pk",
    description: "Complete on-page and off-page SEO for your website. Keyword research, backlinks, and monthly reporting included.",
    deliveryTime: "5 days",
    reviews: 67,
    image: "https://images.unsplash.com/photo-1562577308-9e66f0c65ce5?w=400&q=80"
  },
  {
    id: 5,
    title: "Video Editing & Reels",
    category: "Video",
    price: 35,
    rating: 4.5,
    seller: "reel_master",
    description: "Professional video editing for YouTube, Instagram Reels, and TikTok. Color grading, subtitles, and music included.",
    deliveryTime: "2 days",
    reviews: 305,
    image: "https://images.unsplash.com/photo-1574717024453-354056afc6cc?w=400&q=80"
  },
  {
    id: 6,
    title: "Content Writing & Copywriting",
    category: "Writing",
    price: 20,
    rating: 4.4,
    seller: "words_by_ali",
    description: "SEO-friendly blog posts, product descriptions, and website copy. Native-level English, delivered on time.",
    deliveryTime: "2 days",
    reviews: 178,
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=80"
  },
  {
    id: 7,
    title: "UI/UX Design in Figma",
    category: "Design",
    price: 80,
    rating: 4.9,
    seller: "pixel_usman",
    description: "I will design clean, user-friendly mobile and web UI in Figma. Wireframes, prototypes, and design system included.",
    deliveryTime: "5 days",
    reviews: 55,
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80"
  },
  {
    id: 8,
    title: "Voice Over Recording",
    category: "Audio",
    price: 15,
    rating: 4.6,
    seller: "voice_farrukh",
    description: "Professional voice over for ads, explainer videos, podcasts, and e-learning. Studio quality, fast delivery.",
    deliveryTime: "1 day",
    reviews: 412,
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&q=80"
  },
  {
    id: 9,
    title: "Mobile App Development",
    category: "Programming",
    price: 200,
    rating: 4.8,
    seller: "appdev_bilal",
    description: "I will develop a cross-platform mobile app using React Native. Clean UI, backend integration, and Play Store deployment.",
    deliveryTime: "14 days",
    reviews: 33,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80"
  },
  {
    id: 10,
    title: "WordPress Website Setup",
    category: "Programming",
    price: 50,
    rating: 4.5,
    seller: "wp_expert_98",
    description: "Full WordPress website with custom theme, plugins, contact form, and speed optimization. Ready to launch.",
    deliveryTime: "4 days",
    reviews: 220,
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=400&q=80"
  }
];

// these hold saved and hired services during runtime
let savedServices = [];
let hiredServices = [];

module.exports = { services, savedServices, hiredServices };
