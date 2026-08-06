// Service: News — business logic wrapping NewsRepository
import NewsRepository from '@/repositories/NewsRepository';
import type { NewsArticle } from '@/data/mockData';

const NewsService = {
  async getAll(): Promise<NewsArticle[]> {
    return NewsRepository.list();
  },

  async getPublished(): Promise<NewsArticle[]> {
    const all = await NewsRepository.list();
    return all.filter(n => n.status === 'published');
  },

  async getBySlug(slug: string): Promise<NewsArticle | null> {
    return NewsRepository.getBySlug(slug);
  },

  async create(article: Omit<NewsArticle, 'id'>): Promise<NewsArticle | null> {
    return NewsRepository.create(article);
  },

  async update(id: string, patch: Partial<NewsArticle>): Promise<boolean> {
    return NewsRepository.update(id, patch);
  },

  async remove(id: string): Promise<boolean> {
    return NewsRepository.softDelete(id);
  },
};

export default NewsService;
