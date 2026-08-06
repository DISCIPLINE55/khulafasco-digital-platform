// Service: Gallery — business logic wrapping GalleryRepository
import GalleryRepository from '@/repositories/GalleryRepository';
import type { GalleryAlbum } from '@/data/mockData';

const GalleryService = {
  async getAllAlbums(): Promise<GalleryAlbum[]> {
    return GalleryRepository.listAlbums();
  },

  async createAlbum(album: Omit<GalleryAlbum, 'id'>): Promise<GalleryAlbum | null> {
    return GalleryRepository.createAlbum(album);
  },

  async updateAlbum(id: string, patch: Partial<GalleryAlbum>): Promise<boolean> {
    return GalleryRepository.updateAlbum(id, patch);
  },

  async removeAlbum(id: string): Promise<boolean> {
    return GalleryRepository.softDeleteAlbum(id);
  },
};

export default GalleryService;
