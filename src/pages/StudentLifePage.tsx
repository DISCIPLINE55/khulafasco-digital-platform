import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { Home, Dumbbell, Users, Trophy, Building, BookOpen } from 'lucide-react';

const CLUBS = [
  'Debate & Public Speaking Club', 'Science & Innovation Club', 'Agriculture Club',
  'ICT / Coding Club', 'Literary & Cultural Society', 'Environmental Club',
  'Red Cross Society', 'Students\' Representative Council (SRC)', 'Islamic Students Association',
];

const SPORTS = [
  'Football', 'Volleyball', 'Basketball', 'Table Tennis',
  'Athletics (Track & Field)', 'Handball', 'Chess',
];

const FACILITIES = [
  { name: 'Modern Classrooms', description: 'Well-ventilated, properly equipped classrooms for focused learning.', icon: Building },
  { name: 'Computer Laboratory', description: 'A modern 40-unit computer lab with high-speed internet access.', icon: Building },
  { name: 'Agriculture Laboratory', description: 'Practical facilities for crop science, animal husbandry and soil analysis.', icon: Building },
  { name: 'Library', description: 'Extensive collection of academic texts, Islamic literature and reference materials.', icon: BookOpen },
  { name: 'Dormitories', description: 'Clean, safe and comfortable boarding facilities for resident students.', icon: Home },
  { name: 'Sports Grounds', description: 'Football pitch, volleyball and basketball courts for sporting activities.', icon: Dumbbell },
];

const StudentLifePage: React.FC = () => {
  return (
    <PublicLayout>
      <PageMeta
        title="Student Life"
        description="Discover life at AKAIS — boarding and day facilities, sports, clubs, hostels, and the vibrant community that shapes well-rounded students."
        path="/student-life"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Student Life</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Life Beyond the<br />
              <span className="text-school-green">Classroom</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              At AKAIS, education extends beyond academics. We nurture the whole student through
              sports, clubs, Islamic activities and a vibrant boarding community.
            </p>
          </div>
        </div>
      </section>

      {/* Boarding */}
      <section id="boarding" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <div className="flex items-center gap-2 mb-4">
                <Home size={16} className="text-school-green" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Residential Life</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">Boarding Life</h2>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>Our boarding system provides a structured, safe and supportive environment where students can focus entirely on their studies and personal development. Resident students benefit from supervised evening prep, early morning Islamic studies, and a range of extra-curricular activities.</p>
                <p>The dormitory facilities are clean, secure and well-maintained, with dedicated house masters and mistresses who serve as mentors and guardians to all boarding students.</p>
                <p>Daily schedule includes Fajr prayer, morning exercise, classes, afternoon sports, Asr prayer, prep sessions, Maghrib and Isha prayers, and lights-out — all in a disciplined Islamic routine.</p>
                <p className="italic text-muted-foreground/70">[Boarding fees and full schedule — Pending School Approval]</p>
              </div>
            </div>
            <div className="opacity-0 intersect:opacity-100 transition duration-700 delay-200">
              <img
                src="https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=80"
                alt="Boarding facilities"
                className="rounded-lg w-full aspect-video object-cover border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sports */}
      <section id="sports" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 opacity-0 intersect:opacity-100 transition duration-700">
              <img
                src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&q=80"
                alt="Sports activities"
                className="rounded-lg w-full aspect-video object-cover border border-border"
              />
            </div>
            <div className="order-1 lg:order-2 opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="flex items-center gap-2 mb-4">
                <Dumbbell size={16} className="text-school-green" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Athletics</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">Sports & Athletics</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                Physical education and sports are integral parts of the AKAIS experience. We believe
                in developing healthy, active students who understand the value of teamwork and
                sportsmanship as highlighted in Islamic tradition.
              </p>
              <div className="flex flex-wrap gap-2">
                {SPORTS.map(sport => (
                  <span key={sport} className="text-xs bg-white border border-border px-3 py-1 rounded-full">{sport}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clubs */}
      <section id="clubs" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Users size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Extracurricular</span>
            </div>
            <h2 className="text-2xl font-bold">Clubs & Societies</h2>
            <p className="text-sm text-muted-foreground mt-2">Over 9 clubs and societies for students to explore their interests and develop leadership skills.</p>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {CLUBS.map((club, i) => (
              <span
                key={club}
                className="text-sm bg-muted px-4 py-2 rounded-full border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                {club}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section id="leadership" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <div className="flex items-center gap-2 mb-4">
                <Trophy size={16} className="text-school-green" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Empowerment</span>
              </div>
              <h2 className="text-2xl font-bold mb-4">Student Leadership</h2>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>AKAIS nurtures a culture of servant leadership inspired by Islamic values. Students are encouraged to take on leadership roles in the Students' Representative Council (SRC), house prefectship, and various club executive positions.</p>
                <p>Leadership training, workshops and mentoring programmes help students develop the confidence, integrity and communication skills needed to lead effectively in academia and beyond.</p>
                <p>The school has produced numerous national and community leaders who credit their foundational leadership training at AKAIS.</p>
              </div>
            </div>
            <div className="opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'SRC President', desc: 'Elected student body leader' },
                  { title: 'House Prefects', desc: 'Leaders for each house' },
                  { title: 'Club Executives', desc: '9+ club leadership roles' },
                  { title: 'Peer Counsellors', desc: 'Trained student mentors' },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-4 rounded-lg border border-border">
                    <div className="font-semibold text-sm mb-1">{item.title}</div>
                    <div className="text-xs text-muted-foreground">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section id="facilities" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <h2 className="text-2xl font-bold">School Facilities</h2>
            <p className="text-sm text-muted-foreground mt-2">Modern, well-maintained facilities designed to support holistic learning.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FACILITIES.map((facility, i) => {
              const Icon = facility.icon;
              return (
                <div key={i} className="flex gap-4 p-5 rounded-lg border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500" style={{ transitionDelay: `${i * 80}ms` }}>
                  <div className="shrink-0 w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon size={16} className="text-school-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-1">{facility.name}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{facility.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default StudentLifePage;
