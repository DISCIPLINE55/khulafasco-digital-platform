import React from 'react';
import { SCHOOL, PRAYER_TIMES } from '@/data/school';
import { MapPin, Mail, Phone, Facebook, Twitter, Instagram, Youtube, Clock, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const TopBar: React.FC = () => {
  const [currentPrayer] = React.useState(PRAYER_TIMES[1]); // Default to Dhuhr

  return (
    <div className="bg-foreground text-primary-foreground text-xs">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-1 py-2">
        {/* Left: contact info */}
        <div className="flex flex-wrap items-center gap-4 text-white/80">
          <a href={`https://maps.google.com/?q=${encodeURIComponent(SCHOOL.address)}`}
             target="_blank" rel="noopener noreferrer"
             className="flex items-center gap-1 hover:text-white transition-colors">
            <MapPin size={11} />
            <span>{SCHOOL.town}, {SCHOOL.district}, {SCHOOL.region}, {SCHOOL.country}</span>
          </a>
          <a href={`mailto:${SCHOOL.email}`} className="flex items-center gap-1 hover:text-white transition-colors">
            <Mail size={11} />
            <span>{SCHOOL.email}</span>
          </a>
          <a href={`tel:${SCHOOL.phone}`} className="flex items-center gap-1 hover:text-white transition-colors">
            <Phone size={11} />
            <span>{SCHOOL.phone}</span>
          </a>
        </div>

        {/* Right: prayer time + social + portal */}
        <div className="flex items-center gap-4 text-white/80">
          <div className="hidden md:flex items-center gap-1">
            <Clock size={11} />
            <span>Next Prayer: {currentPrayer.name} {currentPrayer.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <a href={SCHOOL.social.facebook} aria-label="Facebook" className="hover:text-white transition-colors"><Facebook size={13} /></a>
            <a href={SCHOOL.social.twitter} aria-label="Twitter" className="hover:text-white transition-colors"><Twitter size={13} /></a>
            <a href={SCHOOL.social.instagram} aria-label="Instagram" className="hover:text-white transition-colors"><Instagram size={13} /></a>
            <a href={SCHOOL.social.youtube} aria-label="YouTube" className="hover:text-white transition-colors"><Youtube size={13} /></a>
          </div>
          <div className="h-3 w-px bg-white/20" />
          <Link to="/admin/login" className="flex items-center gap-1 hover:text-white transition-colors">
            <User size={11} />
            <span>Portal Login</span>
          </Link>
          <Link to="/admissions"
            className="bg-school-maroon text-white px-3 py-1 rounded text-xs font-medium hover:opacity-90 transition-opacity">
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
