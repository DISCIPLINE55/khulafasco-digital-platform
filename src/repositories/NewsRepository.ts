// Repository: News — all Supabase news/news_categories queries live here
import { supabase } from '@/db/supabase';
import type { NewsArticle } from '@/data/mockData';

function toNewsArticle(row: Record<string, unknown>): NewsArticle {
  const cat = row.category as { name?: string } | string | null;
  return {
    id: row.id as string,
    title: row.title as string,
    slug: row.slug as string,
    excerpt: (row.excerpt as string) ?? '',
    content: (row.content as string) ?? '',
    category: typeof cat === 'object' && cat !== null ? (cat.name ?? 'General') : (cat as string) ?? 'General',
    imageUrl: (row.featured_image as string) ?? '',
    author: 'Communications Office',
    publishedAt: row.published_at
      ? (row.published_at as string).slice(0, 10)
      : (row.created_at as string).slice(0, 10),
    status: (row.status as NewsArticle['status']) ?? 'draft',
    featured: (row.is_featured as boolean) ?? false,
  };
}

const NewsRepository = {
  async list(): Promise<NewsArticle[]> {
    const { data, error } = await supabase
      .from('news')
      .select('id, title, slug, excerpt, content, featured_image, status, published_at, created_at, is_featured, category:news_categories(name)')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(200);
    if (error || !data) return [];
    return data.map(row => toNewsArticle(row as Record<string, unknown>));
  },

  async getBySlug(slug: string): Promise<NewsArticle | null> {
    const { data } = await supabase
      .from('news')
      .select('id, title, slug, excerpt, content, featured_image, status, published_at, created_at, is_featured, category:news_categories(name)')
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle();
    return data ? toNewsArticle(data as Record<string, unknown>) : null;
  },

  async create(article: Omit<NewsArticle, 'id'>): Promise<NewsArticle | null> {
    const slug = article.slug || article.title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const { data, error } = await supabase
      .from('news')
      .insert({
        title: article.title,
        slug,
        excerpt: article.excerpt || null,
        content: article.content || null,
        featured_image: article.imageUrl || null,
        status: article.status,
        is_featured: article.featured,
        published_at: article.status === 'published' ? new Date().toISOString() : null,
        is_active: true,
      })
      .select('id, title, slug, excerpt, content, featured_image, status, published_at, created_at, is_featured')
      .maybeSingle();
    if (error || !data) return null;
    return toNewsArticle({ ...data as Record<string, unknown>, category: article.category });
  },

  async update(id: string, patch: Partial<NewsArticle>): Promise<boolean> {
    const { error } = await supabase
      .from('news')
      .update({
        ...(patch.title !== undefined && { title: patch.title }),
        ...(patch.slug !== undefined && { slug: patch.slug }),
        ...(patch.excerpt !== undefined && { excerpt: patch.excerpt }),
        ...(patch.content !== undefined && { content: patch.content }),
        ...(patch.imageUrl !== undefined && { featured_image: patch.imageUrl }),
        ...(patch.status !== undefined && { status: patch.status }),
        ...(patch.featured !== undefined && { is_featured: patch.featured }),
        ...(patch.status === 'published' && { published_at: new Date().toISOString() }),
      })
      .eq('id', id);
    return !error;
  },

  async softDelete(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('news')
      .update({ is_active: false, deleted_at: new Date().toISOString() })
      .eq('id', id);
    return !error;
  },
};

export default NewsRepository;
