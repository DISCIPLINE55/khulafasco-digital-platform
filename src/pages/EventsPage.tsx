import React from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { EventListSkeleton, EmptyState } from '@/components/common/Skeletons';
import { useCMS } from '@/contexts/CMSContext';
import { Calendar, MapPin, Clock } from 'lucide-react';

const EventsPage: React.FC = () => {
  const { events, eventsLoading } = useCMS();

  const upcoming = events.filter(e => e.status === 'upcoming');
  const past = events.filter(e => e.status === 'completed');

  const formatDate = (d: string) => new Date(d).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });

  const statusColor = (status: string) => {
    if (status === 'upcoming') return 'bg-primary/10 text-school-green';
    if (status === 'ongoing') return 'bg-warning/10 text-warning';
    return 'bg-muted text-muted-foreground';
  };

  return (
    <PublicLayout>
      <PageMeta
        title="Events"
        description="Stay up to date with all AKAIS school events, examinations, PTA meetings, Islamic programmes, and community activities."
        path="/events"
      />
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Calendar</div>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4">Events <span className="text-school-green">Calendar</span></h1>
          <p className="text-white/70 text-base">Stay up to date with all school events, programmes and activities.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {eventsLoading ? (
            <EventListSkeleton count={4} />
          ) : events.length === 0 ? (
            <EmptyState
              icon={<Calendar size={36} />}
              title="No events scheduled."
              description="Check back soon for upcoming school events and activities."
            />
          ) : (
            <>
          {upcoming.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Calendar size={18} className="text-school-green" /> Upcoming Events
              </h2>
              <div className="space-y-4">
                {upcoming.map((event, i) => (
                  <div key={event.id} className="flex gap-5 p-5 rounded-lg border border-border hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500" style={{ transitionDelay: `${i * 80}ms` }}>
                    <div className="shrink-0 w-14 h-14 bg-school-green text-white rounded-lg flex flex-col items-center justify-center text-center">
                      <div className="text-lg font-bold leading-none">{new Date(event.date).getDate()}</div>
                      <div className="text-xs opacity-80">{new Date(event.date).toLocaleString('en-US', { month: 'short' })}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-sm">{event.title}</h3>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor(event.status)}`}>{event.status}</span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2 leading-relaxed">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        {event.time && <span className="flex items-center gap-1"><Clock size={10} />{event.time}</span>}
                        <span className="flex items-center gap-1"><MapPin size={10} />{event.location}</span>
                        <span className="flex items-center gap-1"><Calendar size={10} />{formatDate(event.date)}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {past.length > 0 && (
            <div>
              <h2 className="text-xl font-bold mb-6">Past Events</h2>
              <div className="space-y-3">
                {past.map(event => (
                  <div key={event.id} className="flex gap-4 p-4 rounded-lg border border-border opacity-50">
                    <div className="shrink-0 w-12 h-12 bg-muted rounded-lg flex flex-col items-center justify-center text-center">
                      <div className="text-sm font-bold leading-none">{new Date(event.date).getDate()}</div>
                      <div className="text-xs text-muted-foreground">{new Date(event.date).toLocaleString('en-US', { month: 'short' })}</div>
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm">{event.title}</h3>
                      <div className="text-xs text-muted-foreground mt-0.5">{formatDate(event.date)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
            </>
          )}
        </div>
      </section>
    </PublicLayout>
  );
};

export default EventsPage;
