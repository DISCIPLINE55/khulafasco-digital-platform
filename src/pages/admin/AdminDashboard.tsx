import React from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import { Newspaper, Calendar, Images, Mail, ArrowRight, TrendingUp, Users } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { news, events, albums, contactSubmissions, newsletterEmails } = useCMS();

  const publishedNews = news.filter(n => n.status === 'published').length;
  const draftNews = news.filter(n => n.status === 'draft').length;
  const upcomingEvents = events.filter(e => e.status === 'upcoming').length;
  const newMessages = contactSubmissions.filter(c => c.status === 'new').length;

  const STAT_CARDS = [
    { label: 'Published Articles', value: publishedNews, sub: `${draftNews} drafts`, icon: Newspaper, href: '/admin/news', color: 'green' },
    { label: 'Upcoming Events', value: upcomingEvents, sub: `${events.length} total`, icon: Calendar, href: '/admin/events', color: 'maroon' },
    { label: 'Gallery Albums', value: albums.length, sub: 'All categories', icon: Images, href: '/admin/gallery', color: 'green' },
    { label: 'New Messages', value: newMessages, sub: `${contactSubmissions.length} total`, icon: Mail, href: '/admin/contacts', color: 'maroon' },
    { label: 'Newsletter Subscribers', value: newsletterEmails.length, sub: 'Email list', icon: Users, href: '#', color: 'green' },
  ];

  const recentNews = news.slice(0, 5);
  const recentMessages = contactSubmissions.slice(0, 4);

  return (
    <AdminLayout title="Dashboard" subtitle="Welcome back to the AKAIS CMS">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {STAT_CARDS.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Link
              key={i}
              to={stat.href}
              className="bg-white rounded-lg border border-border p-4 hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${stat.color === 'green' ? 'bg-primary/10' : 'bg-secondary/10'}`}>
                  <Icon size={16} className={stat.color === 'green' ? 'text-school-green' : 'text-school-maroon'} />
                </div>
                <ArrowRight size={12} className="text-muted-foreground group-hover:text-school-green transition-colors mt-1" />
              </div>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div className="text-xs font-medium text-foreground mt-0.5">{stat.label}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{stat.sub}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent News */}
        <div className="bg-white rounded-lg border border-border">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-sm">Recent Articles</h2>
            <Link to="/admin/news" className="text-xs text-school-green font-medium hover:underline flex items-center gap-1">
              Manage <ArrowRight size={11} />
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentNews.map(article => (
              <div key={article.id} className="flex items-center gap-3 px-5 py-3">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{article.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{article.category} · {new Date(article.publishedAt).toLocaleDateString()}</div>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full shrink-0 ${
                  article.status === 'published' ? 'bg-primary/10 text-school-green' :
                  article.status === 'draft' ? 'bg-muted text-muted-foreground' :
                  'bg-warning/10 text-warning'
                }`}>
                  {article.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-lg border border-border">
          <div className="flex items-center justify-between px-5 py-4 border-b border-border">
            <h2 className="font-semibold text-sm">Recent Messages</h2>
            <span className="text-xs text-muted-foreground">{contactSubmissions.length} total</span>
          </div>
          {recentMessages.length > 0 ? (
            <div className="divide-y divide-border">
              {recentMessages.map(msg => (
                <div key={msg.id} className="flex items-start gap-3 px-5 py-3">
                  <div className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${msg.status === 'new' ? 'bg-school-green' : 'bg-muted-foreground'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{msg.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{msg.subject}</div>
                    <div className="text-xs text-muted-foreground/70 mt-0.5">{new Date(msg.submittedAt).toLocaleDateString()}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 py-10 text-center text-sm text-muted-foreground">No messages yet.</div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-lg border border-border p-5">
        <h2 className="font-semibold text-sm mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link to="/admin/news/new" className="inline-flex items-center gap-2 bg-school-green text-white px-4 py-2 rounded text-xs font-medium hover:opacity-90 transition-opacity">
            <Newspaper size={13} /> New Article
          </Link>
          <Link to="/admin/events/new" className="inline-flex items-center gap-2 bg-school-maroon text-white px-4 py-2 rounded text-xs font-medium hover:opacity-90 transition-opacity">
            <Calendar size={13} /> New Event
          </Link>
          <Link to="/admin/gallery" className="inline-flex items-center gap-2 border border-border text-foreground px-4 py-2 rounded text-xs font-medium hover:bg-muted transition-colors">
            <Images size={13} /> Upload Photos
          </Link>
          <Link to="/admin/pages" className="inline-flex items-center gap-2 border border-border text-foreground px-4 py-2 rounded text-xs font-medium hover:bg-muted transition-colors">
            <TrendingUp size={13} /> Edit Pages
          </Link>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
