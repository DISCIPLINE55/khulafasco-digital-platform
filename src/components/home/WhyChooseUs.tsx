import React from 'react';
import { Building2, Trophy, ShieldCheck, Laptop, HeartHandshake } from 'lucide-react';

const REASONS = [
  {
    title: 'Islamic Environment',
    description: 'A nurturing environment rooted in Islamic values, where faith and education go hand in hand to develop God-conscious graduates.',
    icon: Building2,
    color: 'green',
  },
  {
    title: 'Academic Excellence',
    description: 'Rigorous academic standards with dedicated teachers committed to unlocking every student\'s full potential.',
    icon: Trophy,
    color: 'maroon',
  },
  {
    title: 'Discipline & Character',
    description: 'Strong emphasis on moral character, discipline, and Islamic leadership development for life and service.',
    icon: ShieldCheck,
    color: 'green',
  },
  {
    title: 'Modern Education',
    description: 'Up-to-date curriculum, ICT infrastructure and modern teaching methods that prepare students for the modern world.',
    icon: Laptop,
    color: 'maroon',
  },
  {
    title: 'Caring & Supportive',
    description: 'A close-knit school community where every student receives personal attention, care and guidance.',
    icon: HeartHandshake,
    color: 'green',
  },
];

const WhyChooseUs: React.FC = () => {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="text-center mb-12 opacity-0 intersect:opacity-100 transition duration-700">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="h-px w-8 bg-school-green" />
            <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Our Strengths</span>
            <div className="h-px w-8 bg-school-green" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">Why Choose Us</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
            We offer a unique blend of academic rigour and Islamic character formation that prepares students for both this life and the hereafter.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {REASONS.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group flex flex-col items-center text-center p-6 rounded-lg border border-border hover:border-school-green hover:shadow-hover transition-all duration-300 opacity-0 intersect:opacity-100"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 transition-colors ${
                  reason.color === 'green'
                    ? 'bg-primary/10 group-hover:bg-primary/20'
                    : 'bg-secondary/10 group-hover:bg-secondary/20'
                }`}>
                  <Icon
                    size={22}
                    className={reason.color === 'green' ? 'text-school-green' : 'text-school-maroon'}
                  />
                </div>
                <h3 className="font-semibold text-sm text-foreground mb-2">{reason.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
