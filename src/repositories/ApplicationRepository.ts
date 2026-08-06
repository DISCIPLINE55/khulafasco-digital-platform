// Repository: Application — reads/writes applications table
import { supabase } from '@/db/supabase';

export interface ApplicationRow {
  id: string;
  application_number: string;
  applicant_name: string;
  email: string;
  phone: string | null;
  programme_id: string | null;
  academic_year_id: string | null;
  status: string;
  created_at: string;
}

const ApplicationRepository = {
  async list(limit = 100): Promise<ApplicationRow[]> {
    const { data, error } = await supabase
      .from('applications')
      .select('id, application_number, applicant_name, email, phone, programme_id, academic_year_id, status, created_at')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(limit);
    if (error || !data) return [];
    return data as ApplicationRow[];
  },

  async getById(id: string): Promise<ApplicationRow | null> {
    const { data } = await supabase
      .from('applications')
      .select('id, application_number, applicant_name, email, phone, programme_id, academic_year_id, status, created_at')
      .eq('id', id)
      .maybeSingle();
    return (data as ApplicationRow | null);
  },

  async updateStatus(id: string, status: string): Promise<boolean> {
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', id);
    return !error;
  },
};

export default ApplicationRepository;
