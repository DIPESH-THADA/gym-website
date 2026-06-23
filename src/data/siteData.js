import heroImage from "../assets/brothers-hero.jpg";
import classImage from "../assets/brothers-class.jpg";
import coachImage from "../assets/brothers-coach.jpg";
import dumbbellImage from "../assets/img1.jpg";
import strengthFloorImage from "../assets/img2.avif";
import performanceFloorImage from "../assets/img3.jpg";
import freeWeightsImage from "../assets/img4.png";
import premiumFloorImage from "../assets/img5.webp";
import cardioImage from "../assets/img6.jpg";

export const images = {
  hero: heroImage,
  class: classImage,
  coach: coachImage,
};

export const programs = [
  {
    id: "strength",
    eyebrow: "Build power",
    title: "Strength Lab",
    text: "Progressive barbell training, expert coaching and smart programming for measurable strength.",
    meta: "50 min - All levels",
    image: dumbbellImage,
  },
  {
    id: "conditioning",
    eyebrow: "Move faster",
    title: "Engine Room",
    text: "High-energy conditioning that blends sleds, rowing, kettlebells and athletic intervals.",
    meta: "45 min - Intermediate",
    image: cardioImage,
  },
  {
    id: "group",
    eyebrow: "Train together",
    title: "Brothers Circuit",
    text: "A coach-led full-body session powered by teamwork, good music and serious momentum.",
    meta: "50 min - All levels",
    image: performanceFloorImage,
  },
  {
    id: "personal",
    eyebrow: "Made for you",
    title: "Personal Coaching",
    text: "One-to-one training built around your goals, movement, schedule and real life.",
    meta: "60 min - Bespoke",
    image: coachImage,
  },
];

export const programFilters = [
  ["all", "All training"],
  ["strength", "Strength"],
  ["conditioning", "Conditioning"],
  ["group", "Group"],
  ["personal", "Personal"],
];

export const facilities = [
  {
    name: "Main training floor",
    detail: "Premium strength and functional equipment",
    image: premiumFloorImage,
    className: "facility-wide",
  },
  {
    name: "Cardio zone",
    detail: "Treadmills, bikes and cross trainers",
    image: cardioImage,
  },
  {
    name: "Free weights",
    detail: "Full dumbbell and bench collection",
    image: freeWeightsImage,
  },
  {
    name: "Performance floor",
    detail: "Open space for focused training",
    image: performanceFloorImage,
    className: "facility-tall",
  },
  {
    name: "Strength machines",
    detail: "Plate-loaded and selectorized equipment",
    image: strengthFloorImage,
  },
  {
    name: "Dumbbell studio",
    detail: "Weights for every level and goal",
    image: dumbbellImage,
  },
];

export const schedule = {
  Monday: [
    ["06:00", "Engine Room", "Maya", "45 min"],
    ["08:00", "Strength Lab", "Alex", "50 min"],
    ["17:30", "Brothers Circuit", "Darius", "50 min"],
    ["19:00", "Mobility Reset", "Nina", "40 min"],
  ],
  Tuesday: [
    ["06:30", "Strength Lab", "Darius", "50 min"],
    ["09:00", "Mobility Reset", "Nina", "40 min"],
    ["18:00", "Engine Room", "Maya", "45 min"],
    ["19:15", "Boxing Conditioning", "Alex", "50 min"],
  ],
  Wednesday: [
    ["06:00", "Brothers Circuit", "Alex", "50 min"],
    ["08:00", "Engine Room", "Maya", "45 min"],
    ["17:30", "Strength Lab", "Darius", "50 min"],
    ["19:00", "Mobility Reset", "Nina", "40 min"],
  ],
  Thursday: [
    ["06:30", "Engine Room", "Maya", "45 min"],
    ["09:00", "Strength Lab", "Alex", "50 min"],
    ["18:00", "Brothers Circuit", "Darius", "50 min"],
    ["19:15", "Boxing Conditioning", "Alex", "50 min"],
  ],
  Friday: [
    ["06:00", "Strength Lab", "Darius", "50 min"],
    ["08:00", "Mobility Reset", "Nina", "40 min"],
    ["17:30", "Engine Room", "Maya", "45 min"],
    ["18:45", "Brothers Circuit", "Alex", "50 min"],
  ],
};

export const plans = [
  {
    name: "Foundation",
    monthly: 39,
    description: "Everything you need to build a consistent routine.",
    features: [
      "Full gym access",
      "2 group classes / month",
      "Training app",
      "Free induction",
    ],
  },
  {
    name: "Brotherhood",
    monthly: 69,
    description: "Our complete training experience. No limits, no excuses.",
    features: [
      "Unlimited gym access",
      "Unlimited group classes",
      "Monthly body scan",
      "1 guest pass / month",
    ],
    popular: true,
  },
  {
    name: "Performance",
    monthly: 119,
    description: "High-touch coaching for your strongest results.",
    features: [
      "Everything in Brotherhood",
      "2 PT sessions / month",
      "Nutrition strategy",
      "Priority class booking",
    ],
  },
];

export const faqs = [
  [
    "Do I need gym experience?",
    "Not at all. Every new member gets an induction, and every class can be scaled to your current level.",
  ],
  [
    "Can I try Brothers Fitness first?",
    'Yes. Choose "Claim a free pass" and book one complimentary training day - no card required.',
  ],
  [
    "Are classes included?",
    "The Brotherhood and Performance memberships include unlimited classes. Foundation includes two each month.",
  ],
  [
    "Can I pause or cancel?",
    "Yes. Memberships can be paused for travel or injury, and you can cancel with 30 days' notice.",
  ],
];

export const testimonials = [
  {
    quote:
      "I joined for the equipment. I stayed because people actually know your name and want you to win.",
    name: "Marcus T.",
    detail: "Member since 2023",
  },
  {
    quote:
      "The coaches made strength training feel simple. Six months later, I am stronger than I thought possible.",
    name: "Elena R.",
    detail: "Strength Lab member",
  },
  {
    quote:
      "It has the energy of a serious gym without the ego. That balance is incredibly rare.",
    name: "David K.",
    detail: "Performance member",
  },
];

export const stats = [
  ["2,400+", "Active members"],
  ["85", "Weekly classes"],
  ["1,200 m2", "Training space"],
  ["7", "Days a week"],
];
