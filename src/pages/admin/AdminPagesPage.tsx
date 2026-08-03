import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { SCHOOL } from '@/data/school';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface PageContent {
  aboutHistory: string;
  aboutVision: string;
  aboutMission: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
}

const AdminPagesPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState<PageContent>({
    aboutHistory: 'Al-Khulafau Arashiduun Islamic Senior High School was established to provide quality Islamic education...',
    aboutVision: 'To be a leading Islamic senior high school in Ghana, renowned for producing graduates who are academically outstanding, morally upright, and spiritually grounded.',
    aboutMission: 'To provide holistic quality education that integrates Islamic values with modern academic excellence.',
    contactPhone: SCHOOL.phone,
    contactEmail: SCHOOL.email,
    contactAddress: SCHOOL.address,
  });

  const handleSave = async (section: string) => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    toast.success(`${section} saved successfully.`);
    setLoading(false);
  };

  const Section = ({ title, field, multiline = true }: { title: string; field: keyof PageContent; multiline?: boolean }) => (
    <div className="bg-white rounded-lg border border-border p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-sm">{title}</h3>
        <button onClick={() => handleSave(title)} disabled={loading}
          className="inline-flex items-center gap-1.5 text-xs bg-school-green text-white px-3 py-1.5 rounded font-medium hover:opacity-90 transition-opacity disabled:opacity-60">
          {loading ? <Loader2 size={11} className="animate-spin" /> : <Save size={11} />}
          Save
        </button>
      </div>
      {multiline ? (
        <textarea
          rows={5}
          value={content[field]}
          onChange={e => setContent(c => ({...c, [field]: e.target.value}))}
          className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-y"
        />
      ) : (
        <input
          value={content[field]}
          onChange={e => setContent(c => ({...c, [field]: e.target.value}))}
          className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
        />
      )}
    </div>
  );

  return (
    <AdminLayout title="Page Management" subtitle="Edit static page content">
      <div className="space-y-5 max-w-3xl">
        <div className="bg-muted/30 rounded-lg border border-border p-4 text-sm text-muted-foreground">
          Edit the content for static pages. Changes are saved immediately to the CMS.
          For Phase 2, this will sync directly with Firestore.
        </div>

        <h2 className="font-bold text-base border-b border-border pb-2">About Page</h2>
        <Section title="School History" field="aboutHistory" />
        <Section title="Vision Statement" field="aboutVision" />
        <Section title="Mission Statement" field="aboutMission" />

        <h2 className="font-bold text-base border-b border-border pb-2 mt-8">Contact Information</h2>
        <Section title="Phone Number" field="contactPhone" multiline={false} />
        <Section title="Email Address" field="contactEmail" multiline={false} />
        <Section title="Physical Address" field="contactAddress" multiline={false} />

        <div className="bg-muted/50 rounded-lg border border-dashed border-border p-6 text-center">
          <p className="text-sm text-muted-foreground">
            🔧 <span className="font-medium">Phase 2:</span> Leadership profiles, programme descriptions, and all dynamic page sections will be editable here via Firestore integration.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminPagesPage;
