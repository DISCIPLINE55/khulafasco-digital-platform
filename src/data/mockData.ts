// Mock CMS data — in production this would come from Firestore

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  imageUrl: string;
  author: string;
  publishedAt: string;
  status: 'published' | 'draft' | 'scheduled';
  featured: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time?: string;
  location: string;
  category: string;
  imageUrl?: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface GalleryAlbum {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  category: string;
  itemCount: number;
  images: GalleryImage[];
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  albumId: string;
}

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    title: 'Inter-House Sports Competition 2026',
    slug: 'inter-house-sports-competition-2026',
    excerpt: 'Students showcase their talents, teamwork and sportsmanship in a thrilling competition.',
    content: 'Al-Khulafau Arashiduun Islamic Senior High School held its annual Inter-House Sports Competition this April. Students from all four houses — named after the four Rightly-Guided Caliphs — competed fiercely in athletics, football, volleyball, and other disciplines. The event was a testament to the school\'s commitment to holistic education, nurturing both academic and physical excellence. "Pending School Approval" for full event report.',
    category: 'Sports',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_a0261acd-f7ee-499d-894b-ad5fcc433ed6.jpg',
    author: 'Communications Office',
    publishedAt: '2026-04-25',
    status: 'published',
    featured: true,
  },
  {
    id: '2',
    title: 'Ramadan Programme 2026',
    slug: 'ramadan-programme-2026',
    excerpt: 'A blessed Ramadan filled with knowledge, worship and community service.',
    content: 'The school organised a comprehensive Ramadan programme this year, featuring daily Quran recitation competitions, Islamic lectures, community iftar gatherings, and charity drives. Students and staff came together to strengthen their faith and deepen their Islamic knowledge during this blessed month.',
    category: 'Islamic Life',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_fae2e9d8-ed09-4d6f-a6f9-866abf61bfb6.jpg',
    author: 'Islamic Studies Department',
    publishedAt: '2026-04-18',
    status: 'published',
    featured: false,
  },
  {
    id: '3',
    title: 'Computer Lab Commissioned',
    slug: 'computer-lab-commissioned',
    excerpt: 'A new ultra-modern computer lab has been commissioned to enhance ICT learning and digital skills.',
    content: 'Al-Khulafau Arashiduun Islamic Senior High School has commissioned a brand-new, ultra-modern computer laboratory equipped with 40 desktop computers, high-speed internet, and modern teaching software. This investment underscores the school\'s commitment to equipping students with the digital skills necessary for the 21st century.',
    category: 'Infrastructure',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_d7c13d5b-a5c5-4b1f-88ef-18b97b7dccc1.jpg',
    author: 'School Administration',
    publishedAt: '2026-04-10',
    status: 'published',
    featured: false,
  },
  {
    id: '4',
    title: 'WASSCE Results 2025: Outstanding Performance',
    slug: 'wassce-results-2025',
    excerpt: 'School records impressive WASSCE results with significant improvement across all programmes.',
    content: 'The school is proud to announce outstanding West African Senior School Certificate Examination (WASSCE) results for 2025. Students across all four programmes — General Arts, Business, Home Economics, and Agriculture — achieved excellent grades. "Pending School Approval" for detailed statistics.',
    category: 'Academics',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_9b45fde8-ac01-4e1a-bf4b-41690ec53864.jpg',
    author: 'Academic Office',
    publishedAt: '2026-03-15',
    status: 'published',
    featured: false,
  },
  {
    id: '5',
    title: 'New Agriculture Lab Opens',
    slug: 'new-agriculture-lab',
    excerpt: 'A state-of-the-art agriculture laboratory has been opened to enhance practical learning.',
    content: 'The school has opened a new state-of-the-art agriculture laboratory to support practical learning for Agriculture programme students. The lab includes modern equipment for soil analysis, plant cultivation, and animal science experiments.',
    category: 'Infrastructure',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e479dc1d-5d1e-483b-8c47-d5fe8d81236a.jpg',
    author: 'Agriculture Department',
    publishedAt: '2026-02-20',
    status: 'published',
    featured: false,
  },
  {
    id: '6',
    title: 'Students Win Regional Science Quiz',
    slug: 'regional-science-quiz-2026',
    excerpt: 'AKAIS students triumph at the Regional Science and Mathematics Quiz competition.',
    content: 'A team of five students from Al-Khulafau Arashiduun Islamic Senior High School has won the Central Regional Science and Mathematics Quiz. The team demonstrated exceptional academic prowess, bringing honour to the school and the Ekumfi District.',
    category: 'Academics',
    imageUrl: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71d4b93e-0ee9-4bd4-8a60-3da9aa721c52.jpg',
    author: 'Sciences Department',
    publishedAt: '2026-01-30',
    status: 'published',
    featured: false,
  },
];

export const EVENTS: Event[] = [
  {
    id: '1',
    title: 'Parents\' Engagement Meeting',
    description: 'Annual parents\' meeting to discuss academic progress and school development.',
    date: '2026-05-05',
    time: '10:00 AM – 12:00 PM',
    location: 'School Assembly Hall',
    category: 'Academic',
    status: 'upcoming',
  },
  {
    id: '2',
    title: 'End of First Term',
    description: 'End of first academic term. Students to observe all checkout procedures.',
    date: '2026-05-12',
    time: 'All Day',
    location: 'School Campus',
    category: 'Academic',
    status: 'upcoming',
  },
  {
    id: '3',
    title: 'Career Guidance Day',
    description: 'Professional career counsellors and industry experts guide students on career choices.',
    date: '2026-05-20',
    time: '9:00 AM – 2:00 PM',
    location: 'School Hall',
    category: 'Development',
    status: 'upcoming',
  },
  {
    id: '4',
    title: 'Second Term Begins',
    description: 'Resumption for second academic term. All students required to report.',
    date: '2026-06-02',
    time: '8:00 AM',
    location: 'School Campus',
    category: 'Academic',
    status: 'upcoming',
  },
  {
    id: '5',
    title: 'Speech & Prize-Giving Day',
    description: 'Annual ceremony to celebrate academic achievement and recognise outstanding students.',
    date: '2026-07-15',
    time: '10:00 AM',
    location: 'School Grounds',
    category: 'Ceremony',
    status: 'upcoming',
  },
];

export const GALLERY_ALBUMS: GalleryAlbum[] = [
  {
    id: '1',
    title: 'School Campus',
    description: 'Beautiful views of our school campus and facilities.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e5fcd3d9-89d1-454f-9a5d-5f5a8f33594c.jpg',
    category: 'Campus',
    itemCount: 12,
    images: [],
  },
  {
    id: '2',
    title: 'Sports Day 2026',
    description: 'Highlights from our Annual Inter-House Sports Competition.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_a0261acd-f7ee-499d-894b-ad5fcc433ed6.jpg',
    category: 'Sports',
    itemCount: 24,
    images: [],
  },
  {
    id: '3',
    title: 'Ramadan Activities',
    description: 'Moments from our Ramadan 2026 programme.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_fae2e9d8-ed09-4d6f-a6f9-866abf61bfb6.jpg',
    category: 'Islamic Life',
    itemCount: 18,
    images: [],
  },
  {
    id: '4',
    title: 'Graduation Ceremony 2025',
    description: 'Celebrating the Class of 2025.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_6c4861a4-598b-495a-b7a3-20c177a0f1d3.jpg',
    category: 'Ceremony',
    itemCount: 30,
    images: [],
  },
  {
    id: '5',
    title: 'Science & Math Quiz',
    description: 'Our winning team at the Regional Science Quiz 2026.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_9b45fde8-ac01-4e1a-bf4b-41690ec53864.jpg',
    category: 'Academics',
    itemCount: 8,
    images: [],
  },
  {
    id: '6',
    title: 'Classroom Life',
    description: 'Students at work in classes and laboratories.',
    coverImage: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71d4b93e-0ee9-4bd4-8a60-3da9aa721c52.jpg',
    category: 'Academics',
    itemCount: 15,
    images: [],
  },
];

export const FAQ_ADMISSIONS = [
  {
    question: 'What are the entry requirements for AKAIS?',
    answer: 'Applicants must have passed the Basic Education Certificate Examination (BECE) with qualifying grades in English Language, Mathematics, and relevant elective subjects. Specific grade requirements depend on the programme applied for.',
  },
  {
    question: 'How do I apply for admission?',
    answer: 'You can apply online through our Admissions page, or visit the school admissions office directly. Fill out the application form, attach required documents, and submit before the closing date.',
  },
  {
    question: 'What documents are required for admission?',
    answer: 'Required documents include: BECE result slip, birth certificate, passport-sized photograph, two references (one from previous school), and completed application form.',
  },
  {
    question: 'Does the school offer boarding facilities?',
    answer: 'Yes, Al-Khulafau Arashiduun operates both Day and Boarding systems. Boarding students have access to supervised study halls, dormitory facilities, and all-day school programmes.',
  },
  {
    question: 'Is the school open to non-Muslims?',
    answer: 'While the school is rooted in Islamic values and education, it operates as an inclusive institution. Non-Muslim students are welcome and respected, though all students participate in the school\'s Islamic educational environment.',
  },
  {
    question: 'What is the school fees structure?',
    answer: 'School fees are reviewed each academic year. Please contact the admissions office or download our current prospectus for the latest fee schedule. Pending School Approval for exact figures.',
  },
  {
    question: 'Are there scholarships available?',
    answer: 'The school offers merit-based awards to academically outstanding students. For information on available scholarships and bursaries, please contact the school administration office.',
  },
];
