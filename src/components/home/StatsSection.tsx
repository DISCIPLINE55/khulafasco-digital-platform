import React from 'react';
import { Users, GraduationCap, BookOpen, Award, Building2, Home, ShieldCheck } from 'lucide-react';

const STATS = [
  { label: 'Students', value: '1,248+', icon: Users },
  { label: 'Teachers', value: '85+', icon: GraduationCap },
  { label: 'Programmes', value: '4', icon: BookOpen },
  { label: 'Years of Service', value: '25+', icon: Award },
  { label: 'Departments', value: '4', icon: Building2 },
  { label: 'Day & Boarding', value: 'System', icon: Home },
  { label: 'Discipline & Guidance', value: '✓', icon: ShieldCheck },
];

const StatsSection: React.FC = () => {
  return (
    <section className="bg-white border-y border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-0 divide-x divide-border">
          {STATS.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center text-center px-4 py-4 opacity-0 intersect:opacity-100 transition duration-500"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <Icon size={22} className="text-school-green mb-2" />
                <div className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5 font-medium">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
