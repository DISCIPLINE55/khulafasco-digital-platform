// School constants and static data

export const SCHOOL = {
  name: 'Al-Khulafau Arashiduun Islamic Senior High School',
  shortName: 'AKAIS',
  tagline: 'Building Responsible Leaders Guided by the Qur\'an and Sunnah',
  motto: 'Rabbi Zidni Ilman',
  mottoTranslation: '"O Lord, increase me in knowledge"',
  type: 'Private Islamic Senior High School',
  gender: 'Mixed (Boys & Girls)',
  system: 'Day & Boarding',
  region: 'Central Region',
  district: 'Ekumfi District',
  town: 'Ekumfi Twa',
  country: 'Ghana',
  address: 'Ekumfi Twa, Ekumfi District, Central Region, Ghana',
  phone: '055 123 4567',
  email: 'info@akais.edu.gh',
  website: 'www.akais.edu.gh',
  schoolCode: '0030311',
  category: 'F',
  religion: 'Islamic',
  crestUrl: 'https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260804/school-crest.png_1785824174114.png',
  social: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    youtube: '#',
  },
};

export const STATS = [
  { label: 'Students', value: '1,248+', icon: 'users' },
  { label: 'Teachers', value: '85+', icon: 'graduation-cap' },
  { label: 'Programmes', value: '4', icon: 'book-open' },
  { label: 'Years of Service', value: '25+', icon: 'award' },
  { label: 'Departments', value: '4', icon: 'building' },
  { label: 'Day & Boarding', value: 'System', icon: 'home' },
  { label: 'Discipline &', value: 'Guidance', icon: 'shield' },
];

export const PROGRAMMES = [
  {
    id: 'general-arts',
    name: 'General Arts',
    description: 'A comprehensive arts programme covering Literature, History, Geography, Economics, and Social Studies, preparing students for university education in humanities and social sciences.',
    subjects: ['English Language', 'Literature in English', 'History', 'Geography', 'Economics', 'Government', 'French'],
    icon: '📚',
    color: 'green',
  },
  {
    id: 'business',
    name: 'Business',
    description: 'Equipping students with foundational business knowledge in Accounting, Management, and Economics to prepare future entrepreneurs and business professionals.',
    subjects: ['Business Management', 'Financial Accounting', 'Cost Accounting', 'Economics', 'Elective Mathematics', 'Typewriting'],
    icon: '💼',
    color: 'maroon',
  },
  {
    id: 'home-economics',
    name: 'Home Economics',
    description: 'Developing practical skills in food and nutrition, clothing and textiles, and management for the home, equipping students for careers in hospitality, fashion, and family health.',
    subjects: ['Food and Nutrition', 'Clothing and Textiles', 'Management in Living', 'Economics', 'English Language'],
    icon: '🏠',
    color: 'green',
  },
  {
    id: 'agriculture',
    name: 'Agriculture',
    description: 'Practical and theoretical training in crop science, animal husbandry, and agricultural economics, preparing students for careers in Ghana\'s vital agricultural sector.',
    subjects: ['General Agriculture', 'Animal Husbandry', 'Crop Science', 'Agricultural Economics', 'Chemistry', 'Biology'],
    icon: '🌾',
    color: 'maroon',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Islamic Environment',
    description: 'A nurturing environment rooted in Islamic values, where faith and education go hand in hand.',
    icon: 'mosque',
  },
  {
    title: 'Academic Excellence',
    description: 'Rigorous academic standards and dedicated teachers committed to student success.',
    icon: 'trophy',
  },
  {
    title: 'Discipline & Character',
    description: 'Strong emphasis on moral character, discipline, and leadership development.',
    icon: 'shield-check',
  },
  {
    title: 'Modern Education',
    description: 'Up-to-date curriculum and facilities that prepare students for the modern world.',
    icon: 'laptop',
  },
  {
    title: 'Caring & Supportive',
    description: 'A close-knit community where every student receives personal attention and care.',
    icon: 'heart-handshake',
  },
];

export const PRAYER_TIMES = [
  { name: 'Fajr', time: '5:12 AM' },
  { name: 'Dhuhr', time: '12:32 PM' },
  { name: 'Asr', time: '3:55 PM' },
  { name: 'Maghrib', time: '6:21 PM' },
  { name: 'Isha', time: '7:38 PM' },
];

export const DEPARTMENTS = [
  { name: 'Languages & Communication', head: 'Pending School Approval', subjects: ['English', 'French', 'Literature'] },
  { name: 'Sciences & Mathematics', head: 'Pending School Approval', subjects: ['Mathematics', 'Biology', 'Chemistry', 'Physics'] },
  { name: 'Social & Business Studies', head: 'Pending School Approval', subjects: ['History', 'Geography', 'Economics', 'Business'] },
  { name: 'Vocational & Technical', head: 'Pending School Approval', subjects: ['Agriculture', 'Home Economics', 'ICT'] },
];

export const LEADERSHIP = [
  {
    name: 'Pending School Approval',
    title: 'Headmaster',
    bio: 'Pending School Approval',
    image: null,
  },
  {
    name: 'Pending School Approval',
    title: 'Assistant Headmaster (Academic)',
    bio: 'Pending School Approval',
    image: null,
  },
  {
    name: 'Pending School Approval',
    title: 'Assistant Headmaster (Administration)',
    bio: 'Pending School Approval',
    image: null,
  },
];

export const QUICK_ACCESS = [
  { title: 'Admissions', subtitle: 'Apply Online', icon: 'file-text', href: '/admissions', color: 'green' },
  { title: 'GES Posted Students', subtitle: 'Information Access', icon: 'users', href: '/ges-posted', color: 'maroon' },
  { title: 'Portal Login', subtitle: 'Students / Parents', icon: 'log-in', href: '/admin/login', color: 'green' },
  { title: 'Fee Payment', subtitle: 'Online Payment', icon: 'credit-card', href: '#', color: 'maroon' },
  { title: 'Results Checker', subtitle: 'Check Your Results', icon: 'check-square', href: '#', color: 'green' },
  { title: 'Downloads', subtitle: 'Forms & Documents', icon: 'download', href: '#', color: 'maroon' },
  { title: 'Gallery', subtitle: 'Photos & Videos', icon: 'image', href: '/gallery', color: 'green' },
  { title: 'Contact', subtitle: 'Get in Touch', icon: 'phone', href: '/contact', color: 'maroon' },
];
