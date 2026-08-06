import React, { useState } from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { PROGRAMMES, DEPARTMENTS } from '@/data/school';
import PageMeta from '@/components/common/PageMeta';
import { BookOpen, CheckCircle, ChevronDown, ChevronUp, Calendar } from 'lucide-react';

const TERM_CALENDAR = [
  { term: 'First Term', start: 'January', end: 'April', exams: 'March' },
  { term: 'Second Term', start: 'May', end: 'August', exams: 'July' },
  { term: 'Third Term', start: 'September', end: 'December', exams: 'November–December (WASSCE)' },
];

const AcademicsPage: React.FC = () => {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <PublicLayout>
      <PageMeta
        title="Academics"
        description="Explore AKAIS academic programmes: General Arts, Business, Home Economics, and Agriculture. WASSCE-aligned curriculum delivered by dedicated teachers."
        path="/academics"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 font-medium mb-3">Academics</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Academic <span className="text-school-green">Excellence</span><br />
              Rooted in Values
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              We offer four WAEC-approved programmes, each designed to equip students with the knowledge,
              skills and character needed for higher education and purposeful living.
            </p>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section id="programmes" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-2">What We Offer</div>
            <h2 className="text-2xl md:text-3xl font-bold">Our Programmes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMMES.map((prog, index) => (
              <div
                key={prog.id}
                id={prog.id}
                className="rounded-lg border border-border p-6 hover:border-school-green transition-all opacity-0 intersect:opacity-100 duration-500"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="text-3xl">{prog.icon}</div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-base text-foreground mb-1">{prog.name}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{prog.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {prog.subjects.map(subject => (
                        <span key={subject} className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section id="departments" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-2">Organisation</div>
            <h2 className="text-2xl md:text-3xl font-bold">Departments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {DEPARTMENTS.map((dept, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-border p-5 opacity-0 intersect:opacity-100 transition duration-500"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-primary/10 rounded flex items-center justify-center">
                    <BookOpen size={14} className="text-school-green" />
                  </div>
                  <h3 className="font-semibold text-sm">{dept.name}</h3>
                </div>
                <div className="text-xs text-muted-foreground mb-2">
                  <span className="font-medium">Head:</span> {dept.head}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {dept.subjects.map(s => (
                    <span key={s} className="text-xs bg-muted px-2 py-0.5 rounded">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar */}
      <section id="calendar" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Calendar size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Schedule</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Academic Calendar 2026</h2>
            <p className="text-xs text-muted-foreground mt-2 italic">[Exact dates — Pending School Approval]</p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Term</th>
                    <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Starts</th>
                    <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Ends</th>
                    <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground">Exams</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {TERM_CALENDAR.map((term, i) => (
                    <tr key={i} className="hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 font-medium">{term.term}</td>
                      <td className="py-3 px-4 text-muted-foreground">{term.start}</td>
                      <td className="py-3 px-4 text-muted-foreground">{term.end}</td>
                      <td className="py-3 px-4 text-muted-foreground">{term.exams}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <h2 className="text-2xl md:text-3xl font-bold">Academic Achievements</h2>
            <p className="text-muted-foreground mt-2 text-sm">Our students consistently excel in national and regional competitions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'WASSCE Performance', value: 'Pending School Approval', icon: '🏆' },
              { title: 'Regional Competitions', value: 'Multiple Awards', icon: '🥇' },
              { title: 'University Placements', value: 'Pending School Approval', icon: '🎓' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-lg border border-border p-6 text-center opacity-0 intersect:opacity-100 transition duration-500" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                <p className="text-school-green font-bold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default AcademicsPage;
