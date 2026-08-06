# Requirements Document

## 1. Application Overview

**Application Name**: AKAIS Digital Ecosystem

**Application Description**: Al-Khulafau Arashiduun Islamic Senior High School Digital Platform - A comprehensive public-facing website with integrated Content Management System (CMS) for managing school information, news, events, and multimedia content.

**School Information**:
- Name: Al-Khulafau Arashiduun Islamic Senior High School
- Type: Private Islamic Senior High School
- Gender: Mixed (Day and Boarding)
- Region: Central Region, Ekumfi District, Ekumfi Twa, Ghana
- School Code: 0030311
- Category: F
- System: Day & Boarding
- Religion: Islamic
- Programmes: General Arts, Business, Home Economics, Agriculture
- Motto: \"Rabbi Zidni Ilman\"
- Contact: Phone 055 123 4567, Email info@akais.edu.gh
- School Crest: https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260803/1000436018.png
- Design Reference: https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260803/1000436023.png

**Color System**:
- Primary Green: #0E683C
- Secondary Maroon: #800020
- Accent Light Cream: #F7F5E1
- Neutral White: #FFFFFF
- Dark: #1A1A1A

**Phase Scope**: Phase 1 only - Public website with admin CMS. Architecture prepared for future Phase 2 school management system integration.

---

## 2. Users and Usage Scenarios

### 2.1 Target Users

**Public Users**:
- Prospective students and parents seeking school information
- Current students and parents accessing school updates
- Alumni and community members
- General public interested in the school

**Administrative Users**:
- Super Admin: Full system access and management
- Content Admin: Content creation and publishing

**Future Users** (Architecture prepared):
- Headmaster
- Teachers
- Students
- Parents
- Accountant

### 2.2 Core Usage Scenarios

**Public Users**:
- Browse school information, programmes, and facilities
- View latest news and upcoming events
- Access admissions information and download prospectus
- Submit online applications
- View photo and video gallery
- Contact school through contact form
- Subscribe to newsletter

**Administrative Users**:
- Login to admin dashboard
- Create, edit, publish, and delete news articles
- Manage events and calendar
- Upload and organize gallery media
- Edit page content (About, Mission, Vision, Leadership, Contact)
- Manage media library
- Configure system settings

---

## 3. Page Structure and Functional Description

### 3.1 Page Structure

```
Public Website
├── Home Page
├── About Page
├── Academics Page
├── Admissions Page
├── Student Life Page
├── Islamic Life Page
├── Gallery Page
├── News & Events Page
└── Contact Page

Admin System
└── Admin CMS Dashboard
    ├── Dashboard Overview
    ├── News Management
    ├── Event Management
    ├── Gallery Management
    ├── Page Management
    ├── Media Library
    ├── User Management
    └── Settings
```

### 3.2 Public Website Pages

#### 3.2.1 Home Page

**Top Bar**:
- Display school location: Ekumfi Twa, Ekumfi District, Central Region, Ghana
- Display email: info@akais.edu.gh
- Display phone: 055 123 4567
- Display current prayer times
- Display social media icons with links
- Portal Login button
- Apply Now CTA button

**Mega Navigation Menu**:
- Home
- About
- Academics (dropdown: Programmes, Academic, Student Support, Resources)
- Admissions
- Student Life
- Islamic Life
- Gallery
- News & Events
- Contact

**Hero Section**:
- Display school crest (https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260803/1000436018.png)
- Display school name: Al-Khulafau Arashiduun Islamic Senior High School
- Display headline: \"Building Responsible Leaders Guided by the Qur'an and Sunnah\"
- Display subtitle
- Three action buttons: Apply Now, Virtual Tour, Download Prospectus
- School image slideshow

**Statistics Section**:
- Display 7 key statistics:
  - 1,248+ Students
  - 85+ Teachers
  - 4 Programmes
  - 25+ Years of Service
  - 4 Departments
  - Day & Boarding System
  - Discipline & Guidance

**Latest News & Events Section**:
- Display latest 3-6 news articles from CMS
- Display upcoming events preview
- Link to full News & Events page

**Quick Access Cards** (8 cards):
- Admissions: Link to Apply Online
- GES Posted Students: Information access
- Portal Login: Students/Parents login
- Fee Payment: Online payment link
- Results Checker: Results access
- Downloads: Forms & Documents
- Gallery: Photos & Videos
- Contact: Get in Touch

**Newsletter Subscription**:
- Email input field
- Subscribe button
- Store subscription in database

**Footer**:
- About Us section
- Quick Links section
- Programmes section
- Contact Information: Phone 055 123 4567, Email info@akais.edu.gh, Location
- School Information: School Code 0030311, Category F, Gender Mixed, System Day & Boarding, Religion Islamic
- Social media links
- Copyright information

#### 3.2.2 About Page

**Content Sections** (all editable via CMS):
- School History
- Vision statement
- Mission statement
- Core Values
- Leadership team profiles with photos
- School motto: \"Rabbi Zidni Ilman\"

**Default Content**: Display \"Pending School Approval\" placeholders where information is unavailable

#### 3.2.3 Academics Page

**Programmes Section**:
- General Arts programme details
- Business programme details
- Home Economics programme details
- Agriculture programme details

**Additional Sections**:
- Departments overview
- Curriculum information
- Academic Calendar
- Results access
- Academic Achievements

#### 3.2.4 Admissions Page

**Content Sections**:
- Admission Process steps
- Admission Requirements
- Online Application Form
- Frequently Asked Questions
- Prospectus Download button

**Application Form**:
- Collect applicant information
- Submit application to database
- Send confirmation notification

#### 3.2.5 Student Life Page

**Content Sections**:
- Boarding facilities and life
- Sports activities and facilities
- Clubs and societies
- Student leadership opportunities
- School facilities overview
- Islamic Life integration

#### 3.2.6 Islamic Life Page

**Content Sections**:
- Daily Prayer Times display
- Islamic Calendar
- Islamic Events schedule
- Quran Activities and programmes
- Islamic Studies curriculum

#### 3.2.7 Gallery Page

**Gallery Organization**:
- Display photo albums by category
- Display video gallery
- Filter by categories
- Lightbox view for images
- Video player for videos

#### 3.2.8 News & Events Page

**News Section**:
- Display all published news articles
- Filter by category, date
- Search functionality
- Article detail view with full content

**Events Section**:
- Display upcoming events calendar
- Display past events archive
- Event detail view
- Calendar integration

#### 3.2.9 Contact Page

**Contact Information**:
- School address: Ekumfi Twa, Ekumfi District, Central Region, Ghana
- Phone: 055 123 4567
- Email: info@akais.edu.gh
- Social media links

**Contact Form**:
- Name, Email, Phone, Subject, Message fields
- Submit button
- Store submission in database
- Send notification to admin

**Location Map**:
- Embedded map showing school location

### 3.3 Admin CMS Dashboard

#### 3.3.1 Authentication

**Login Page**:
- Email and password input fields
- Login button
- Authenticate using Firebase Authentication
- Redirect to dashboard upon successful login

**User Roles**:
- Super Admin: Full access to all features
- Content Admin: Access to content management features

**Future Roles** (prepared in architecture):
- Headmaster
- Teacher
- Student
- Parent
- Accountant

#### 3.3.2 Dashboard Overview

**Statistics Display**:
- Total news articles count
- Total events count
- Total gallery items count
- Recent activity log
- Quick action buttons

#### 3.3.3 News Management

**News List View**:
- Display all news articles in table format
- Show title, category, status, publish date, author
- Filter by status (Published, Draft, Scheduled)
- Search by title or content
- Actions: Edit, Delete, View

**Create/Edit News**:
- Title input field
- Content rich text editor
- Category selection
- Featured image upload
- Status selection (Draft, Published, Scheduled)
- Publish date/time picker for scheduled posts
- Author assignment
- Save and Publish buttons

**Delete News**:
- Confirmation dialog
- Permanently remove from database

#### 3.3.4 Event Management

**Event List View**:
- Display all events in table/calendar format
- Show title, date, location, status
- Filter by date range, status
- Actions: Edit, Delete, View

**Create/Edit Event**:
- Event title
- Event description
- Event date and time
- Location
- Category
- Featured image
- Status (Upcoming, Ongoing, Completed)
- Save button

#### 3.3.5 Gallery Management

**Gallery Organization**:
- Create and manage albums
- Upload multiple images/videos
- Organize by categories
- Set album cover image
- Reorder items

**Media Upload**:
- Drag and drop upload
- Bulk upload support
- Image preview
- Add captions and descriptions

#### 3.3.6 Page Management

**Editable Pages**:
- About page sections (History, Vision, Mission, Core Values)
- Leadership profiles (Add, Edit, Delete team members)
- Contact information
- Other static page content

**Content Editor**:
- Rich text editor for formatted content
- Image upload and embedding
- Save and Preview buttons

#### 3.3.7 Media Library

**Media Management**:
- View all uploaded media files
- Filter by type (Images, Videos, Documents)
- Search by filename
- View file details (size, upload date, dimensions)
- Delete unused media
- Organize into folders

#### 3.3.8 User Management

**User List**:
- Display all admin users
- Show username, email, role, status
- Actions: Edit, Deactivate, Delete

**Create/Edit User**:
- Username, Email, Password fields
- Role assignment (Super Admin, Content Admin)
- Status (Active, Inactive)
- Save button

#### 3.3.9 Settings

**System Settings**:
- School information editing
- Contact details
- Social media links
- Prayer times configuration
- Email notification settings
- General site settings

---

## 4. Business Rules and Logic

### 4.1 Authentication and Authorization

**Login Process**:
- User enters email and password
- System validates credentials via Firebase Authentication
- Upon success, create session and redirect to dashboard
- Upon failure, display error message

**Role-Based Access**:
- Super Admin: Access all admin features
- Content Admin: Access News, Events, Gallery, Page Management only
- Unauthorized users redirected to login page

### 4.2 Content Publishing Workflow

**News/Event Status**:
- Draft: Saved but not visible on public website
- Published: Immediately visible on public website
- Scheduled: Automatically published at specified date/time

**Publishing Rules**:
- Only published content appears on public website
- Scheduled posts automatically change to published status at scheduled time
- Draft content only visible in admin dashboard

### 4.3 Data Storage

**Database Collections** (Firestore):
- users: Admin user accounts and roles
- roles: Role definitions and permissions
- pages: Editable page content
- news: News articles
- events: Event information
- gallery: Photo and video albums
- media: Uploaded media files
- settings: System configuration
- contacts: Contact form submissions
- applications: Admission applications

**Future Collections** (prepared in architecture):
- students
- teachers
- fees
- attendance
- results
- classes
- subjects

**Media Storage**:
- All uploaded images, videos, documents stored in Firebase Storage
- Media URLs stored in Firestore database

### 4.4 Form Submissions

**Contact Form**:
- Validate all required fields
- Store submission in contacts collection
- Send email notification to admin
- Display success message to user

**Application Form**:
- Validate all required fields
- Store application in applications collection
- Send confirmation email to applicant
- Send notification to admissions team

**Newsletter Subscription**:
- Validate email format
- Check for duplicate subscriptions
- Store email in database
- Send confirmation email

### 4.5 Prayer Times

**Display Logic**:
- Fetch current prayer times based on school location (Ekumfi Twa, Ghana)
- Display on top bar of all public pages
- Update daily automatically

---

## 5. Exceptions and Edge Cases

| Scenario | Handling |
|----------|----------|
| User attempts to access admin dashboard without login | Redirect to login page |
| Content Admin tries to access User Management | Display \"Access Denied\" message |
| Image upload exceeds size limit | Display error message, prevent upload |
| Network error during form submission | Display error message, allow retry |
| Scheduled post time is in the past | Display warning, require valid future date |
| Delete news article with no confirmation | Require confirmation dialog before deletion |
| Empty search results | Display \"No results found\" message |
| Missing featured image for news | Display default placeholder image |
| Invalid email format in forms | Display validation error, prevent submission |
| Duplicate newsletter subscription | Display \"Already subscribed\" message |
| Media file not found | Display broken image placeholder |
| Session expires during admin work | Redirect to login, preserve unsaved work if possible |

---

## 6. Acceptance Criteria

1. User visits home page and views school information, statistics, latest news, and quick access cards
2. User clicks \"Admissions\" in navigation menu and views admission process and requirements
3. User fills out and submits online application form, receives confirmation
4. Admin logs into CMS dashboard with valid credentials
5. Admin creates new news article, sets status to \"Published\", article appears on public News & Events page
6. Admin uploads images to gallery, organizes into album, images display on public Gallery page
7. Admin edits About page content (Vision, Mission), changes save and display on public About page
8. Public user submits contact form, admin receives notification and submission appears in admin dashboard

---

## 7. Out of Scope for This Phase

**Phase 2 Features** (not implemented in Phase 1):
- Student portal and student management
- Teacher portal and teacher management
- Parent portal and parent access
- Fee management and online payment processing
- Attendance tracking system
- Results management and online results checker
- Class and subject management
- Timetable management
- Library management
- Exam management
- Report card generation
- SMS/Email bulk messaging
- Mobile application
- Advanced analytics and reporting
- Integration with external educational systems
- E-learning and online classroom features
- Student performance tracking
- Behavior and discipline tracking
- Staff payroll management
- Inventory management
- Transport management
- Hostel/Boarding management system
- Alumni portal and management