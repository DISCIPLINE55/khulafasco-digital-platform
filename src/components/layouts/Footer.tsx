import React from 'react';
import { Link } from 'react-router-dom';
import { SCHOOL } from '@/data/school';
import { MapPin, Phone, Mail, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={SCHOOL.crestUrl} alt="School Crest" className="h-12 w-auto object-contain brightness-0 invert" />
              <div>
                <div className="font-bold text-sm leading-tight">AL-KHULAFAU ARASHIDUUN</div>
                <div className="text-xs text-white/60">ISLAMIC SENIOR HIGH SCHOOL</div>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              {SCHOOL.tagline}. A centre of academic excellence and Islamic education committed to developing disciplined, knowledgeable and God-conscious leaders.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a href={SCHOOL.social.facebook} aria-label="Facebook" className="p-2 rounded-full border border-white/20 hover:border-white/60 text-white/70 hover:text-white transition-all"><Facebook size={14} /></a>
              <a href={SCHOOL.social.twitter} aria-label="Twitter" className="p-2 rounded-full border border-white/20 hover:border-white/60 text-white/70 hover:text-white transition-all"><Twitter size={14} /></a>
              <a href={SCHOOL.social.instagram} aria-label="Instagram" className="p-2 rounded-full border border-white/20 hover:border-white/60 text-white/70 hover:text-white transition-all"><Instagram size={14} /></a>
              <a href={SCHOOL.social.youtube} aria-label="YouTube" className="p-2 rounded-full border border-white/20 hover:border-white/60 text-white/70 hover:text-white transition-all"><Youtube size={14} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'News & Events', href: '/news' },
                { label: 'Gallery', href: '/gallery' },
                { label: 'Admissions', href: '/admissions' },
                { label: 'Student Life', href: '/student-life' },
                { label: 'Islamic Life', href: '/islamic-life' },
                { label: 'Contact Us', href: '/contact' },
              ].map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-white/70 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programmes */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">Programmes</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'General Arts', href: '/academics#general-arts' },
                { label: 'Business', href: '/academics#business' },
                { label: 'Home Economics', href: '/academics#home-economics' },
                { label: 'Agriculture', href: '/academics#agriculture' },
                { label: 'Downloads', href: '#' },
                { label: 'Academic Calendar', href: '/academics#calendar' },
                { label: 'Student Handbook', href: '#' },
                { label: 'Prospectus', href: '/admissions#prospectus' },
              ].map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-white/70 hover:text-white transition-colors">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + School Info */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5 text-white/70">
                <Phone size={14} className="shrink-0 mt-0.5" />
                <a href={`tel:${SCHOOL.phone}`} className="hover:text-white transition-colors">{SCHOOL.phone}</a>
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <Mail size={14} className="shrink-0 mt-0.5" />
                <a href={`mailto:${SCHOOL.email}`} className="hover:text-white transition-colors">{SCHOOL.email}</a>
              </li>
              <li className="flex items-start gap-2.5 text-white/70">
                <MapPin size={14} className="shrink-0 mt-0.5" />
                <span>{SCHOOL.address}</span>
              </li>
            </ul>

            <div className="mt-6 pt-5 border-t border-white/10">
              <h4 className="text-sm font-semibold uppercase tracking-widest text-white/40 mb-3">School Information</h4>
              <dl className="space-y-1.5 text-xs text-white/60">
                <div className="flex justify-between gap-2"><dt>School Code:</dt><dd className="text-white/80">0030311</dd></div>
                <div className="flex justify-between gap-2"><dt>Category:</dt><dd className="text-white/80">F</dd></div>
                <div className="flex justify-between gap-2"><dt>Gender:</dt><dd className="text-white/80">Mixed</dd></div>
                <div className="flex justify-between gap-2"><dt>System:</dt><dd className="text-white/80">Day & Boarding</dd></div>
                <div className="flex justify-between gap-2"><dt>Religion:</dt><dd className="text-white/80">Islamic</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© {currentYear} {SCHOOL.name}. All Rights Reserved.</span>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="hover:text-white/80 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white/80 transition-colors">Terms of Use</Link>
            <Link to="/cookie-policy" className="hover:text-white/80 transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
