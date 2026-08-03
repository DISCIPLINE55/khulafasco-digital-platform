import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import { useCMS } from '@/contexts/CMSContext';

const NewsEventsSection: React.FC = () => {
  const { news, events } = useCMS();
  const publishedNews = news.filter(n => n.status === 'published').slice(0, 3);
  const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 5);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      month: date.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
      full: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    };
  };

  return (
    <section className="section-padding bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Latest News */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-1">Stay Informed</div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground">Latest News & Events</h2>
              </div>
              <Link to="/news" className="text-school-green text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                View All <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-5">
              {publishedNews.map((article, index) => {
                const date = formatDate(article.publishedAt);
                return (
                  <article
                    key={article.id}
                    className="flex gap-4 group opacity-0 intersect:opacity-100 transition duration-500"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {/* Date badge */}
                    <div className="shrink-0 w-14 flex flex-col items-center text-center pt-1">
                      <div className="text-xl font-bold text-foreground leading-none">{date.day}</div>
                      <div className="text-xs font-semibold text-school-green">{date.month}</div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 border-l border-border pl-4">
                      <span className="inline-block text-xs text-school-maroon font-medium bg-secondary/10 px-2 py-0.5 rounded mb-1">
                        {article.category}
                      </span>
                      <h3 className="font-semibold text-sm text-foreground leading-snug mb-1 group-hover:text-school-green transition-colors">
                        <Link to={`/news/${article.slug}`}>{article.title}</Link>
                      </h3>
                      <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{article.excerpt}</p>
                      <Link
                        to={`/news/${article.slug}`}
                        className="inline-flex items-center gap-1 text-xs text-school-green font-medium mt-2 hover:gap-2 transition-all"
                      >
                        Read More <ArrowRight size={11} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-1">What's Coming</div>
                <h2 className="text-xl md:text-2xl font-bold text-foreground">Upcoming Events</h2>
              </div>
              <Link to="/events" className="text-school-green text-sm font-medium flex items-center gap-1 hover:gap-2 transition-all">
                View Calendar <ArrowRight size={14} />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingEvents.map((event, index) => {
                const date = formatDate(event.date);
                return (
                  <div
                    key={event.id}
                    className="flex items-start gap-3 p-3 rounded-lg border border-border bg-white hover:border-school-green transition-colors opacity-0 intersect:opacity-100 duration-500"
                    style={{ transitionDelay: `${index * 80}ms` }}
                  >
                    <div className="shrink-0 w-10 h-10 bg-school-green text-white rounded flex flex-col items-center justify-center text-center">
                      <div className="text-sm font-bold leading-none">{date.day}</div>
                      <div className="text-xs leading-none opacity-80">{date.month}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-foreground leading-snug">{event.title}</div>
                      {event.time && (
                        <div className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                          <Calendar size={10} /> {event.time}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              to="/events"
              className="mt-4 flex items-center justify-center gap-2 w-full py-2.5 border border-school-green text-school-green text-sm font-medium rounded hover:bg-school-green hover:text-white transition-colors"
            >
              View Full Calendar
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsSection;
