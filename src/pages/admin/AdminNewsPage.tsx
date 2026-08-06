import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import type { NewsArticle } from '@/data/mockData';
import { Plus, Edit2, Trash2, Eye, Search, Filter } from 'lucide-react';
import { toast } from 'sonner';

const AdminNewsPage: React.FC = () => {
  const { news, deleteNews, updateNews } = useCMS();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const navigate = useNavigate();

  const filtered = news
    .filter(n => statusFilter === 'all' || n.status === statusFilter)
    .filter(n => !search || n.title.toLowerCase().includes(search.toLowerCase()));

  const handleDelete = async (id: string) => {
    await deleteNews(id);
    setConfirmDelete(null);
    toast.success('Article deleted.');
  };

  const toggleStatus = async (article: NewsArticle) => {
    const newStatus = article.status === 'published' ? 'draft' : 'published';
    await updateNews(article.id, { status: newStatus });
    toast.success(`Article ${newStatus === 'published' ? 'published' : 'unpublished'}.`);
  };

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      published: 'bg-primary/10 text-school-green',
      draft: 'bg-muted text-muted-foreground',
      scheduled: 'bg-warning/10 text-warning',
    };
    return map[status] ?? 'bg-muted text-muted-foreground';
  };

  return (
    <AdminLayout title="News Management" subtitle="Create, edit and publish news articles">
      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text" placeholder="Search articles..." value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none">
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
        </select>
        <Link to="/admin/news/new"
          className="inline-flex items-center gap-2 bg-school-green text-white px-4 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity shrink-0">
          <Plus size={14} /> New Article
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">Title</th>
                <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">Category</th>
                <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">Status</th>
                <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">Date</th>
                <th className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map(article => (
                <tr key={article.id} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-medium text-sm truncate max-w-64">{article.title}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-64">{article.excerpt.slice(0, 60)}…</div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-muted-foreground">{article.category}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <button
                      onClick={() => toggleStatus(article)}
                      className={`text-xs px-2.5 py-0.5 rounded-full font-medium cursor-pointer ${statusBadge(article.status)}`}
                    >
                      {article.status}
                    </button>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-muted-foreground">
                    {new Date(article.publishedAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <Link to={`/news/${article.slug}`} target="_blank"
                        className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                        <Eye size={14} />
                      </Link>
                      <Link to={`/admin/news/${article.id}/edit`}
                        className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-school-green">
                        <Edit2 size={14} />
                      </Link>
                      <button
                        onClick={() => setConfirmDelete(article.id)}
                        className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-destructive">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={5} className="py-10 text-center text-sm text-muted-foreground">No articles found.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          Showing {filtered.length} of {news.length} articles
        </div>
      </div>

      {/* Delete Confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-border p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-bold mb-2">Delete Article?</h3>
            <p className="text-sm text-muted-foreground mb-5">This action cannot be undone. The article will be permanently deleted.</p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(confirmDelete)}
                className="flex-1 bg-destructive text-destructive-foreground py-2 rounded text-sm font-medium hover:opacity-90 transition-opacity">
                Delete
              </button>
              <button onClick={() => setConfirmDelete(null)}
                className="flex-1 border border-border py-2 rounded text-sm font-medium hover:bg-muted transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminNewsPage;
