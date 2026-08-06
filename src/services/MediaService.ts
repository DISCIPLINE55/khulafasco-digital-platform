// Service: Media — business logic wrapping MediaRepository
import MediaRepository from '@/repositories/MediaRepository';
import type { MediaRow } from '@/repositories/MediaRepository';

export type { MediaRow };

const MediaService = {
  async getAll(): Promise<MediaRow[]> {
    return MediaRepository.list();
  },

  async upload(bucket: string, file: File, pathPrefix = ''): Promise<string | null> {
    const ext = file.name.split('.').pop() ?? 'bin';
    const safeName = file.name
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9.\-_]/g, '');
    const path = pathPrefix ? `${pathPrefix}/${Date.now()}-${safeName}` : `${Date.now()}-${safeName}`;
    return MediaRepository.uploadFile(bucket, path, file);
  },

  async remove(id: string): Promise<boolean> {
    return MediaRepository.softDelete(id);
  },
};

export default MediaService;
