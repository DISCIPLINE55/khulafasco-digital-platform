import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { PRAYER_TIMES } from '@/data/school';
import { Moon, BookOpen, Star, Calendar } from 'lucide-react';

const QURAN_ACTIVITIES = [
  { title: 'Daily Quran Recitation', description: 'Morning and evening recitation sessions for all students before and after classes.' },
  { title: 'Hifz Programme', description: 'Voluntary Quran memorisation programme with qualified Hafiz teachers. [Pending School Approval]' },
  { title: 'Tafsir Classes', description: 'Weekly Quran interpretation classes to deepen understanding of the Holy Quran.' },
  { title: 'Quran Competition', description: 'Annual interschool and internal Quran recitation competitions.' },
  { title: 'Islamic Library', description: 'A dedicated Islamic studies library with Quran, Hadith books and Islamic literature.' },
];

const ISLAMIC_EVENTS = [
  { name: 'Mawlid al-Nabi', description: 'Celebration of the Prophet\'s birthday with lectures and nasheeds.', month: 'Rabi\' al-Awwal' },
  { name: 'Ramadan Programme', description: 'Month-long programme with Tarawih, Quran khatm, and charity drives.', month: 'Ramadan' },
  { name: 'Eid al-Fitr Celebration', description: 'School-wide Eid celebration with prayers and festivities.', month: 'Shawwal' },
  { name: 'Eid al-Adha Celebration', description: 'Eid prayer, sacrifice and charitable activities.', month: 'Dhu al-Hijjah' },
  { name: 'Islamic Awareness Week', description: 'Week-long programme on Islamic knowledge, culture and values.', month: 'Annual' },
];

const IslamicLifePage: React.FC = () => {
  return (
    <PublicLayout>
      <PageMeta
        title="Islamic Life"
        description="Explore Islamic life at AKAIS — daily prayers, Quran programmes, Islamic studies, and a faith-centred environment built on Taqwa and knowledge."
        path="/islamic-life"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Islamic Life</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Faith at the<br />
              <span className="text-school-green">Heart of Learning</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              At AKAIS, Islamic values are not separate from education — they are its foundation.
              Every aspect of school life is guided by the Quran and Sunnah.
            </p>
          </div>
        </div>
      </section>

      {/* Prayer Times */}
      <section id="prayer-times" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <div className="flex items-center gap-2 mb-4">
                <Moon size={16} className="text-school-green" />
                <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Daily Schedule</span>
              </div>
              <h2 className="text-2xl font-bold mb-3">Prayer Times</h2>
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                Five daily prayers are observed by the school community. Students are given time to
                perform Salah, and facilities are provided for proper Wudu (ablution). Prayer is
                central to the daily school routine.
              </p>
              <p className="text-xs italic text-muted-foreground/70 mb-4">
                [Times below are approximate for Ekumfi Twa, Central Region, Ghana. Exact times vary by season.]
              </p>
            </div>
            <div className="opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="bg-muted/30 rounded-lg border border-border overflow-hidden">
                <div className="bg-school-green text-white px-5 py-3 text-sm font-semibold">
                  Today's Prayer Times — Ekumfi Twa
                </div>
                <div className="divide-y divide-border">
                  {PRAYER_TIMES.map((prayer, i) => (
                    <div key={i} className="flex items-center justify-between px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <Star size={13} className="text-school-green" />
                        <span className="font-medium text-sm">{prayer.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground font-medium">{prayer.time}</span>
                    </div>
                  ))}
                </div>
                <div className="px-5 py-3 text-xs text-muted-foreground/70 italic border-t border-border">
                  Prayer times updated daily based on Ekumfi Twa coordinates.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quran Activities */}
      <section id="quran" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <BookOpen size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Quranic Education</span>
            </div>
            <h2 className="text-2xl font-bold">Quran Activities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {QURAN_ACTIVITIES.map((activity, i) => (
              <div
                key={i}
                className="bg-white p-5 rounded-lg border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mb-3">
                  <BookOpen size={14} className="text-school-green" />
                </div>
                <h3 className="font-semibold text-sm mb-1">{activity.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Islamic Events */}
      <section id="calendar" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Calendar size={16} className="text-school-green" />
              <span className="text-xs uppercase tracking-widest text-muted-foreground font-medium">Annual Programme</span>
            </div>
            <h2 className="text-2xl font-bold">Islamic Events Calendar</h2>
          </div>
          <div className="max-w-2xl mx-auto space-y-4">
            {ISLAMIC_EVENTS.map((event, i) => (
              <div
                key={i}
                className="flex gap-4 items-start p-4 rounded-lg border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="shrink-0 bg-school-green/10 text-school-green text-xs font-semibold px-2 py-1 rounded text-center min-w-24">
                  {event.month}
                </div>
                <div>
                  <h3 className="font-semibold text-sm">{event.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Islamic Studies */}
      <section id="studies" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <h2 className="text-2xl font-bold mb-4">Islamic Studies</h2>
              <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
                <p>Islamic Studies is a core subject for all students at AKAIS, covering Tawheed (theology), Fiqh (jurisprudence), Seerah (Prophetic biography), Hadith studies, and Islamic history.</p>
                <p>Our qualified Islamic Studies teachers ensure that students develop a thorough understanding of Islam not just as a religion, but as a complete way of life that guides every decision and action.</p>
                <p>Students also study Arabic to improve their understanding of the Quran and Islamic texts directly.</p>
              </div>
            </div>
            <div className="opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="space-y-3">
                {['Tawheed & Aqeedah', 'Fiqh & Islamic Jurisprudence', 'Seerah (Prophetic Biography)', 'Hadith Studies', 'Arabic Language', 'Islamic History & Civilisation'].map((subject, i) => (
                  <div key={i} className="flex items-center gap-3 bg-white p-3.5 rounded-lg border border-border">
                    <div className="w-2 h-2 rounded-full bg-school-green shrink-0" />
                    <span className="text-sm font-medium">{subject}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default IslamicLifePage;
