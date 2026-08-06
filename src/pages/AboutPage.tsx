import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import { SCHOOL, LEADERSHIP, DEPARTMENTS } from '@/data/school';
import PageMeta from '@/components/common/PageMeta';
import { Target, Eye, Heart, Users, BookOpen } from 'lucide-react';

const CORE_VALUES = [
  { title: 'Taqwa (God-Consciousness)', description: 'Nurturing a deep awareness of Allah in all aspects of life and learning.' },
  { title: 'Ilm (Knowledge)', description: 'Pursuing academic and Islamic knowledge as a religious obligation and path to excellence.' },
  { title: 'Adab (Discipline & Respect)', description: 'Cultivating respect for knowledge, elders, peers, and the rules of conduct.' },
  { title: 'Khidma (Service)', description: 'Developing leaders who serve their communities with compassion and integrity.' },
  { title: 'Ibtikar (Innovation)', description: 'Encouraging creative thinking and problem-solving within an Islamic framework.' },
];

const AboutPage: React.FC = () => {
  return (
    <PublicLayout>
      <PageMeta
        title="About Us"
        description={`Learn about ${SCHOOL.name} — our history, mission, vision, leadership, and core Islamic values that guide our educational approach in Ghana.`}
        path="/about"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 font-medium mb-3">About Us</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Building Leaders<br />Since <span className="text-school-green">Our Founding</span>
            </h1>
            <p className="text-white/70 text-base md:text-lg leading-relaxed">
              Al-Khulafau Arashiduun Islamic Senior High School is a private Islamic institution
              committed to academic excellence and Islamic character formation in the heart of the Central Region.
            </p>
          </div>
        </div>
      </section>

      {/* School History */}
      <section id="history" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen size={18} className="text-school-green" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Our Story</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-5">School History</h2>
              <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
                <p>
                  Al-Khulafau Arashiduun Islamic Senior High School, affectionately known as AKAIS,
                  was established with the vision of providing quality secondary education grounded
                  in Islamic principles to the people of Ekumfi and the wider Central Region of Ghana.
                </p>
                <p>
                  Named after the four Rightly-Guided Caliphs (Khulafau Arashiduun) who succeeded
                  the Prophet Muhammad (SAW), the school embodies the virtues of wisdom, justice,
                  knowledge, and disciplined leadership that characterised these great leaders.
                </p>
                <p>
                  Over the years, the school has grown from a small institution to a recognised centre
                  of academic excellence with over 1,200 students, 85 dedicated teachers, and a track
                  record of outstanding WASSCE results. The school operates both Day and Boarding
                  systems and offers four main programmes.
                </p>
                <p className="text-xs italic text-muted-foreground/70">
                  [Full founding history and milestones — Pending School Approval]
                </p>
              </div>
            </div>
            <div className="opacity-0 intersect:opacity-100 transition duration-700 delay-200">
              <img
                src="https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e5fcd3d9-89d1-454f-9a5d-5f5a8f33594c.jpg"
                alt="School campus"
                className="rounded-lg w-full aspect-video object-cover border border-border"
              />
              <div className="mt-4 flex items-center gap-4 text-sm">
                <div className="text-center">
                  <div className="font-bold text-xl text-foreground">25+</div>
                  <div className="text-xs text-muted-foreground">Years of Service</div>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <div className="font-bold text-xl text-foreground">1,248+</div>
                  <div className="text-xs text-muted-foreground">Students Enrolled</div>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <div className="font-bold text-xl text-foreground">0030311</div>
                  <div className="text-xs text-muted-foreground">School Code</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section id="vision" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg border border-border opacity-0 intersect:opacity-100 transition duration-700">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <Eye size={18} className="text-school-green" />
                </div>
                <h2 className="text-xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To be a leading Islamic senior high school in Ghana, renowned for producing graduates who
                are academically outstanding, morally upright, and spiritually grounded — ready to lead and
                serve in every sphere of society.
              </p>
              <p className="text-xs italic text-muted-foreground/70 mt-4">[Official vision statement — Pending School Approval]</p>
            </div>

            <div className="bg-white p-8 rounded-lg border border-border opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Target size={18} className="text-school-maroon" />
                </div>
                <h2 className="text-xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To provide holistic quality education that integrates Islamic values with modern academic
                excellence, developing disciplined, knowledgeable and responsible citizens equipped to
                contribute positively to Ghana and the global community.
              </p>
              <p className="text-xs italic text-muted-foreground/70 mt-4">[Official mission statement — Pending School Approval]</p>
            </div>
          </div>

          {/* Motto */}
          <div className="mt-8 bg-school-green text-white rounded-lg p-8 text-center opacity-0 intersect:opacity-100 transition duration-700 delay-200">
            <div className="text-2xl md:text-3xl font-bold mb-2 arabic-text">رَبِّ زِدْنِي عِلْمًا</div>
            <div className="text-lg font-semibold mb-1">"{SCHOOL.motto}"</div>
            <div className="text-white/80 text-sm">{SCHOOL.mottoTranslation}</div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section id="values" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Heart size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">What We Stand For</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((value, index) => (
              <div
                key={index}
                className="flex gap-4 p-5 rounded-lg border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="shrink-0 w-6 h-6 rounded-full bg-school-green/10 flex items-center justify-center mt-0.5">
                  <div className="w-2 h-2 rounded-full bg-school-green" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-foreground mb-1">{value.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Users size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Administration</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold">School Leadership</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {LEADERSHIP.map((leader, index) => (
              <div
                key={index}
                className="bg-white rounded-lg border border-border p-6 text-center opacity-0 intersect:opacity-100 transition duration-500"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <Users size={28} className="text-muted-foreground" />
                </div>
                <h3 className="font-bold text-sm text-foreground">{leader.name}</h3>
                <div className="text-xs text-school-green font-medium mt-1">{leader.title}</div>
                <p className="text-xs text-muted-foreground mt-3 leading-relaxed">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* School Info */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-6 text-center">School Profile</h2>
            <dl className="divide-y divide-border">
              {[
                ['Full Name', SCHOOL.name],
                ['School Code', SCHOOL.schoolCode],
                ['Category', SCHOOL.category],
                ['Type', SCHOOL.type],
                ['Gender', SCHOOL.gender],
                ['System', SCHOOL.system],
                ['Religion', SCHOOL.religion],
                ['Location', SCHOOL.address],
                ['Phone', SCHOOL.phone],
                ['Email', SCHOOL.email],
                ['Programmes', 'General Arts, Business, Home Economics, Agriculture'],
                ['Motto', `${SCHOOL.motto} — ${SCHOOL.mottoTranslation}`],
              ].map(([label, value]) => (
                <div key={label} className="flex py-3 gap-4">
                  <dt className="w-32 shrink-0 text-xs font-semibold text-muted-foreground uppercase tracking-wide">{label}</dt>
                  <dd className="flex-1 min-w-0 text-sm text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default AboutPage;
