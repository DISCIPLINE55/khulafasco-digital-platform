import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SCHOOL } from '@/data/school';

interface NavItem {
  label: string;
  href: string;
  children?: {
    label: string;
    href: string;
    description?: string;
  }[];
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'General Arts', href: '/academics#general-arts', description: 'Humanities & Social Sciences' },
      { label: 'Business', href: '/academics#business', description: 'Commerce & Management' },
      { label: 'Home Economics', href: '/academics#home-economics', description: 'Food, Nutrition & Textiles' },
      { label: 'Agriculture', href: '/academics#agriculture', description: 'Crop Science & Animal Husbandry' },
      { label: 'Departments', href: '/academics#departments', description: 'Academic Departments' },
      { label: 'Academic Calendar', href: '/academics#calendar', description: 'Term Dates & Events' },
      { label: 'Examinations', href: '/academics#exams', description: 'WASSCE & Internal Exams' },
      { label: 'Results & Achievements', href: '/academics#achievements', description: 'Academic Records' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
    children: [
      { label: 'How to Apply', href: '/admissions#process' },
      { label: 'Requirements', href: '/admissions#requirements' },
      { label: 'Application Form', href: '/admissions#form' },
      { label: 'FAQs', href: '/admissions#faqs' },
      { label: 'Download Prospectus', href: '/admissions#prospectus' },
    ],
  },
  {
    label: 'Student Life',
    href: '/student-life',
    children: [
      { label: 'Boarding Life', href: '/student-life#boarding' },
      { label: 'Sports', href: '/student-life#sports' },
      { label: 'Clubs & Societies', href: '/student-life#clubs' },
      { label: 'Student Leadership', href: '/student-life#leadership' },
      { label: 'Facilities', href: '/student-life#facilities' },
    ],
  },
  {
    label: 'Islamic Life',
    href: '/islamic-life',
    children: [
      { label: 'Prayer Times', href: '/islamic-life#prayer-times' },
      { label: 'Islamic Calendar', href: '/islamic-life#calendar' },
      { label: 'Quran Activities', href: '/islamic-life#quran' },
      { label: 'Islamic Studies', href: '/islamic-life#studies' },
    ],
  },
  { label: 'Gallery', href: '/gallery' },
  {
    label: 'News & Events',
    href: '/news',
    children: [
      { label: 'Latest News', href: '/news' },
      { label: 'Events Calendar', href: '/events' },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : 'border-b border-border'}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <img
              src={SCHOOL.crestUrl}
              alt={`${SCHOOL.shortName} School Crest`}
              className="h-10 md:h-12 w-auto object-contain"
            />
            <div className="hidden sm:block">
              <div className="font-bold text-sm md:text-base leading-tight text-school-green">
                AL-KHULAFAU ARASHIDUUN
              </div>
              <div className="text-xs text-muted-foreground leading-tight">
                ISLAMIC SENIOR HIGH SCHOOL
              </div>
            </div>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-0">
            {NAV_ITEMS.map(item => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <button
                    className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded transition-colors ${
                      isActive(item.href)
                        ? 'text-school-green'
                        : 'text-foreground hover:text-school-green'
                    }`}
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                    onClick={() => setActiveDropdown(activeDropdown === item.label ? null : item.label)}
                  >
                    {item.label}
                    <ChevronDown size={13} className={`transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    to={item.href}
                    className={`block px-3 py-2 text-sm font-medium rounded transition-colors ${
                      isActive(item.href)
                        ? 'text-school-green'
                        : 'text-foreground hover:text-school-green'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}

                {/* Active indicator */}
                {isActive(item.href) && (
                  <div className="absolute bottom-0 left-3 right-3 h-0.5 bg-school-green rounded-full" />
                )}

                {/* Dropdown */}
                {item.children && activeDropdown === item.label && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-0 bg-white border border-border rounded-lg shadow-lg min-w-48 py-2 z-50"
                    onMouseEnter={() => setActiveDropdown(item.label)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    {item.children.map(child => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block px-4 py-2.5 text-sm hover:bg-muted transition-colors"
                      >
                        <div className="font-medium text-foreground">{child.label}</div>
                        {child.description && (
                          <div className="text-xs text-muted-foreground mt-0.5">{child.description}</div>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2">
            <Link
              to="/admissions"
              className="hidden md:inline-flex items-center bg-school-green text-white px-4 py-2 rounded text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Apply Now
            </Link>
            <button
              className="lg:hidden p-2 rounded hover:bg-muted transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white max-h-[75vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map(item => (
              <div key={item.label}>
                <Link
                  to={item.href}
                  className={`block px-3 py-2.5 text-sm font-medium rounded transition-colors ${
                    isActive(item.href)
                      ? 'text-school-green bg-muted'
                      : 'text-foreground hover:bg-muted'
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="ml-4 mt-1 space-y-1 border-l-2 border-border pl-3">
                    {item.children.map(child => (
                      <Link
                        key={child.href}
                        to={child.href}
                        className="block py-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 border-t border-border">
              <Link
                to="/admissions"
                className="block w-full text-center bg-school-green text-white px-4 py-2.5 rounded text-sm font-medium"
                onClick={() => setMobileOpen(false)}
              >
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
