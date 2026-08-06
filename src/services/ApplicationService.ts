// Service: Application — wraps ApplicationRepository with business logic
import ApplicationRepository from '@/repositories/ApplicationRepository';
import type { ApplicationRow } from '@/repositories/ApplicationRepository';

export type { ApplicationRow };

const ApplicationService = {
  async getAll(): Promise<ApplicationRow[]> {
    return ApplicationRepository.list();
  },

  async getById(id: string): Promise<ApplicationRow | null> {
    return ApplicationRepository.getById(id);
  },

  async approve(id: string): Promise<boolean> {
    return ApplicationRepository.updateStatus(id, 'accepted');
  },

  async reject(id: string): Promise<boolean> {
    return ApplicationRepository.updateStatus(id, 'rejected');
  },

  async setUnderReview(id: string): Promise<boolean> {
    return ApplicationRepository.updateStatus(id, 'under_review');
  },
};

export default ApplicationService;
