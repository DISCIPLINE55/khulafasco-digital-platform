import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = ['Sports', 'Islamic Life', 'Academics', 'Infrastructure', 'Ceremony', 'General'];

const AdminNewsEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isNew = !id || id === 'new';
  const { news, createNews, updateNews } = useCMS();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '', slug: '', excerpt: '', content: '',
    category: 'General', imageUrl: '', author: 'Communications Office',
    publishedAt: new Date().toISOString().split('T')[0],
    status: 'draft' as 'published' | 'draft' | 'scheduled',
    featured: false,
  });

  useEffect(() => {
    if (!isNew) {
      const article = news.find(n => n.id === id);
      if (article) setForm({ ...article });
    }
  }, [id, news, isNew]);

  const slugify = (text: string) =>
    text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();

  const handleSubmit = async (e: React.FormEvent, publishNow?: boolean) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 500));

    const data = {
      ...form,
      slug: form.slug || slugify(form.title),
      status: publishNow ? 'published' as const : form.status,
    };

    if (isNew) {
      await createNews(data);
      toast.success('Article created successfully.');
    } else if (id) {
      await updateNews(id, data);
      toast.success('Article updated successfully.');
    }
    navigate('/admin/news');
    setLoading(false);
  };

  return (
    <AdminLayout title={isNew ? 'New Article' : 'Edit Article'}>
      <div className="max-w-3xl">
        <Link to="/admin/news" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-5">
          <ArrowLeft size={14} /> Back to News
        </Link>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="bg-white rounded-lg border border-border p-6 space-y-4">
            <h2 className="font-semibold text-sm border-b border-border pb-3">Article Details</h2>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Title *</label>
              <input required value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value, slug: slugify(e.target.value)}))}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Article title" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Slug</label>
              <input value={form.slug} onChange={e => setForm(f => ({...f, slug: e.target.value}))}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono text-xs" placeholder="article-slug" />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Excerpt *</label>
              <textarea required rows={2} value={form.excerpt} onChange={e => setForm(f => ({...f, excerpt: e.target.value}))}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                placeholder="Brief summary of the article..." />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Content *</label>
              <textarea required rows={8} value={form.content} onChange={e => setForm(f => ({...f, content: e.target.value}))}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y"
                placeholder="Write the full article content here..." />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Category *</label>
                <select required value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Author</label>
                <input value={form.author} onChange={e => setForm(f => ({...f, author: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Publish Date</label>
                <input type="date" value={form.publishedAt} onChange={e => setForm(f => ({...f, publishedAt: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value as typeof form.status}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1.5">Featured Image URL</label>
              <input value={form.imageUrl} onChange={e => setForm(f => ({...f, imageUrl: e.target.value}))}
                className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono text-xs" placeholder="https://..." />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(f => ({...f, featured: e.target.checked}))}
                className="rounded border-border" />
              <label htmlFor="featured" className="text-sm font-medium cursor-pointer">Feature this article on homepage</label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3">
            <button type="submit" disabled={loading}
              className="inline-flex items-center gap-2 border border-border text-foreground px-5 py-2.5 rounded text-sm font-medium hover:bg-muted transition-colors disabled:opacity-70">
              {loading && <Loader2 size={13} className="animate-spin" />}
              Save as Draft
            </button>
            <button type="button" disabled={loading} onClick={e => handleSubmit(e as any, true)}
              className="inline-flex items-center gap-2 bg-school-green text-white px-5 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-70">
              {loading && <Loader2 size={13} className="animate-spin" />}
              Publish
            </button>
            <Link to="/admin/news"
              className="inline-flex items-center gap-2 border border-border text-muted-foreground px-5 py-2.5 rounded text-sm font-medium hover:bg-muted transition-colors">
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default AdminNewsEditor;
