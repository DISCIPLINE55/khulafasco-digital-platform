
-- ==========================================
-- 008: Seed Data
-- ==========================================

-- ---- Roles ----
INSERT INTO roles (name, display_name, description) VALUES
  ('super_admin',          'Super Administrator',    'Full system access'),
  ('headmaster',           'Headmaster',             'School head access'),
  ('assistant_headmaster', 'Assistant Headmaster',   'Deputy head access'),
  ('teacher',              'Teacher',                'Teaching staff'),
  ('accountant',           'Accountant',             'Finance management'),
  ('admissions_officer',   'Admissions Officer',     'Admissions management'),
  ('librarian',            'Librarian',              'Library management'),
  ('house_master',         'House Master',           'Hostel management'),
  ('parent',               'Parent/Guardian',        'Parent portal access'),
  ('student',              'Student',                'Student portal access'),
  ('alumni',               'Alumni',                 'Alumni portal access'),
  ('content_admin',        'Content Administrator',  'CMS content management')
ON CONFLICT (name) DO NOTHING;

-- ---- Programmes ----
INSERT INTO programmes (name, code, description, duration_years) VALUES
  ('General Arts',    'GA',  'Core Arts subjects including Literature, History, Government, Economics', 3),
  ('Business',        'BUS', 'Business subjects including Accounting, Economics, Business Management',  3),
  ('Home Economics',  'HE',  'Food & Nutrition, Textiles, Management in Living',                        3),
  ('Agriculture',     'AGR', 'Crop Production, Animal Husbandry, Soil Science',                        3)
ON CONFLICT (code) DO NOTHING;

-- ---- Departments ----
INSERT INTO departments (name, code) VALUES
  ('Languages',       'LANG'),
  ('Sciences',        'SCI'),
  ('Mathematics',     'MATH'),
  ('Social Studies',  'SOC'),
  ('Islamic Studies', 'ISL'),
  ('Business',        'BUS'),
  ('Home Economics',  'HEC'),
  ('Agriculture',     'AGR'),
  ('Physical Education','PE'),
  ('ICT',             'ICT')
ON CONFLICT (code) DO NOTHING;

-- ---- News Categories ----
INSERT INTO news_categories (name, slug, description, color) VALUES
  ('Academic News',    'academic-news',    'News related to academics and results',   '#0E683C'),
  ('School Events',    'school-events',    'News about school events and activities', '#800020'),
  ('Sports',           'sports',           'Sports news and competitions',            '#0E683C'),
  ('Islamic Life',     'islamic-life',     'Islamic activities and programmes',       '#800020'),
  ('Announcements',    'announcements',    'General school announcements',            '#0E683C'),
  ('Admissions',       'admissions',       'Admissions-related news',                '#800020'),
  ('Alumni',           'alumni',           'Alumni news and achievements',            '#0E683C')
ON CONFLICT (slug) DO NOTHING;

-- ---- Admission Statuses ----
INSERT INTO admission_statuses (name, description) VALUES
  ('pending',      'Application received, awaiting review'),
  ('under_review', 'Application currently under review'),
  ('accepted',     'Application accepted'),
  ('rejected',     'Application not accepted'),
  ('deferred',     'Application deferred to next intake'),
  ('withdrawn',    'Application withdrawn by applicant')
ON CONFLICT (name) DO NOTHING;

-- ---- Fee Categories ----
INSERT INTO fee_categories (name, description) VALUES
  ('Tuition',          'Academic tuition fees'),
  ('Boarding',         'Boarding and accommodation fees'),
  ('Feeding',          'Feeding fees for boarders'),
  ('Examination',      'Examination and assessment fees'),
  ('ICT',              'ICT laboratory and computer fees'),
  ('Sports',           'Sports and recreation fees'),
  ('Library',          'Library subscription fees'),
  ('PTA Levies',       'Parent-Teacher Association levies'),
  ('Uniform',          'School uniform fees'),
  ('Registration',     'Annual registration fees')
ON CONFLICT (name) DO NOTHING;

-- ---- Payment Methods ----
INSERT INTO payment_methods (name) VALUES
  ('Cash'),
  ('Mobile Money (MTN)'),
  ('Mobile Money (Vodafone)'),
  ('Bank Transfer'),
  ('Cheque'),
  ('Ghana.gov Portal')
ON CONFLICT (name) DO NOTHING;

-- ---- Book Categories ----
INSERT INTO book_categories (name) VALUES
  ('Textbooks'),
  ('Reference Books'),
  ('Islamic Literature'),
  ('Fiction'),
  ('Science & Technology'),
  ('History & Geography'),
  ('Business & Economics'),
  ('Agriculture'),
  ('Periodicals')
ON CONFLICT (name) DO NOTHING;

-- ---- Asset Categories ----
INSERT INTO asset_categories (name) VALUES
  ('Furniture'),
  ('ICT Equipment'),
  ('Laboratory Equipment'),
  ('Sports Equipment'),
  ('Kitchen Equipment'),
  ('Vehicles'),
  ('Generators'),
  ('Audio-Visual Equipment'),
  ('Office Equipment')
ON CONFLICT (name) DO NOTHING;

-- ---- Site Settings ----
INSERT INTO site_settings (key, value, description, is_public) VALUES
  ('school_name',      'Al-Khulafau Arashiduun Islamic Senior High School', 'Official school name', true),
  ('school_short_name','AKAIS',                'Short name / acronym',              true),
  ('school_motto',     'Rabbi Zidni Ilman',    'School motto',                      true),
  ('school_phone',     '055 123 4567',         'Main phone number',                 true),
  ('school_email',     'info@akais.edu.gh',    'Main email address',                true),
  ('school_address',   'Ekumfi Twa, Ekumfi District, Central Region, Ghana', 'Physical address', true),
  ('school_code',      '0030311',              'GES school code',                   true),
  ('school_category',  'F',                    'GES school category',               true),
  ('school_region',    'Central Region',       'Region',                            true),
  ('school_district',  'Ekumfi District',      'District',                          true),
  ('maintenance_mode', 'false',                'Toggle maintenance mode',           false),
  ('online_applications','true',              'Enable online applications',         true),
  ('facebook_url',     'https://facebook.com/akais.edu.gh', 'Facebook page',       true),
  ('twitter_url',      '',                    'Twitter/X page',                     true),
  ('instagram_url',    '',                    'Instagram page',                     true),
  ('youtube_url',      '',                    'YouTube channel',                    true)
ON CONFLICT (key) DO NOTHING;

-- ---- Navigation Menu ----
INSERT INTO navigation_menu (label, url, sort_order, target) VALUES
  ('Home',         '/',             1, '_self'),
  ('About',        '/about',        2, '_self'),
  ('Academics',    '/academics',    3, '_self'),
  ('Admissions',   '/admissions',   4, '_self'),
  ('Student Life', '/student-life', 5, '_self'),
  ('Islamic Life', '/islamic-life', 6, '_self'),
  ('Gallery',      '/gallery',      7, '_self'),
  ('News & Events','/news',         8, '_self'),
  ('Contact',      '/contact',      9, '_self')
ON CONFLICT DO NOTHING;

-- ---- FAQs ----
INSERT INTO faqs (question, answer, category, sort_order) VALUES
  ('What programmes does AKAIS offer?',
   'AKAIS offers four programmes: General Arts, Business, Home Economics, and Agriculture.',
   'admissions', 1),
  ('What is the admission requirement?',
   'Students must have a BECE aggregate of 24 or better and be of good character and conduct.',
   'admissions', 2),
  ('Is AKAIS a mixed school?',
   'Yes, AKAIS is a mixed school accepting both male and female students on Day and Boarding basis.',
   'admissions', 3),
  ('What is the school code?',
   'The GES school code for AKAIS is 0030311.',
   'general', 4),
  ('Are there scholarship opportunities?',
   'Yes, the school offers scholarships for academically outstanding and financially challenged students.',
   'finance', 5),
  ('What is the school motto?',
   'The school motto is "Rabbi Zidni Ilman" meaning "O Lord, increase me in knowledge" (Quran 20:114).',
   'general', 6),
  ('How do I apply online?',
   'Visit our Admissions page and complete the online application form. You will receive a confirmation email with your application number.',
   'admissions', 7)
ON CONFLICT DO NOTHING;

-- ---- Academic Year ----
INSERT INTO academic_years (name, start_date, end_date, is_current) VALUES
  ('2024/2025', '2024-09-01', '2025-07-31', false),
  ('2025/2026', '2025-09-01', '2026-07-31', true)
ON CONFLICT (name) DO NOTHING;
