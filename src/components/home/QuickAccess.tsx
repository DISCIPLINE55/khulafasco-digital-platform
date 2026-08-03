import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Users, LogIn, CreditCard,
  CheckSquare, Download, Image, Phone
} from 'lucide-react';

const CARDS = [
  { title: 'Admissions', subtitle: 'Apply Online', icon: FileText, href: '/admissions', color: 'green' },
  { title: 'GES Posted Students', subtitle: 'Information Access', icon: Users, href: '/ges-posted', color: 'maroon' },
  { title: 'Portal Login', subtitle: 'Students / Parents', icon: LogIn, href: '/admin/login', color: 'green' },
  { title: 'Fee Payment', subtitle: 'Online (Coming Soon)', icon: CreditCard, href: '#', color: 'maroon' },
  { title: 'Results Checker', subtitle: 'Check Your Results', icon: CheckSquare, href: '#', color: 'green' },
  { title: 'Downloads', subtitle: 'Forms & Documents', icon: Download, href: '#', color: 'maroon' },
  { title: 'Gallery', subtitle: 'Photos & Videos', icon: Image, href: '/gallery', color: 'green' },
  { title: 'Contact', subtitle: 'Get in Touch', icon: Phone, href: '/contact', color: 'maroon' },
];

const QuickAccess: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
          <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-1">Quick Access</div>
          <h2 className="text-xl md:text-2xl font-bold text-foreground">What Can We Help You With?</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CARDS.map((card, index) => {
            const Icon = card.icon;
            const isGreen = card.color === 'green';
            return (
              <Link
                key={index}
                to={card.href}
                className="group flex flex-col items-center text-center p-5 rounded-lg border border-border hover:shadow-hover hover:-translate-y-0.5 transition-all duration-200 opacity-0 intersect:opacity-100"
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-colors ${
                  isGreen
                    ? 'bg-primary/10 group-hover:bg-primary group-hover:text-white'
                    : 'bg-secondary/10 group-hover:bg-secondary group-hover:text-white'
                }`}>
                  <Icon
                    size={20}
                    className={`transition-colors ${isGreen ? 'text-school-green group-hover:text-white' : 'text-school-maroon group-hover:text-white'}`}
                  />
                </div>
                <div className="font-semibold text-sm text-foreground leading-tight">{card.title}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{card.subtitle}</div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default QuickAccess;
