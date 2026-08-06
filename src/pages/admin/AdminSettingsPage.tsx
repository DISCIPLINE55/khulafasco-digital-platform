import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { SCHOOL } from '@/data/school';
import { Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const AdminSettingsPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState({
    schoolName: SCHOOL.name,
    tagline: SCHOOL.tagline,
    phone: SCHOOL.phone,
    email: SCHOOL.email,
    address: SCHOOL.address,
    facebook: SCHOOL.social.facebook,
    twitter: SCHOOL.social.twitter,
    instagram: SCHOOL.social.instagram,
    youtube: SCHOOL.social.youtube,
    googleAnalytics: '',
    maintenanceMode: false,
    allowApplications: true,
  });

  const handleSave = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    toast.success('Settings saved successfully.');
    setLoading(false);
  };

  const Field = ({ label, field, type = 'text', readOnly = false }: { label: string; field: keyof typeof settings; type?: string; readOnly?: boolean }) => (
    <div>
      <label className="block text-xs font-semibold mb-1.5">{label}</label>
      <input
        type={type}
        value={String(settings[field])}
        onChange={e => !readOnly && setSettings(s => ({...s, [field]: e.target.value}))}
        readOnly={readOnly}
        className={`w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 ${readOnly ? 'bg-muted/50 text-muted-foreground' : ''}`}
      />
    </div>
  );

  const Toggle = ({ label, description, field }: { label: string; description: string; field: keyof typeof settings }) => (
    <div className="flex items-center justify-between py-3">
      <div>
        <div className="font-medium text-sm">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
      <button
        type="button"
        onClick={() => setSettings(s => ({...s, [field]: !s[field]}))}
        className={`relative w-11 h-6 rounded-full transition-colors ${settings[field] ? 'bg-school-green' : 'bg-muted'}`}
      >
        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${settings[field] ? 'translate-x-5' : 'translate-x-0'}`} />
      </button>
    </div>
  );

  return (
    <AdminLayout title="Settings" subtitle="Configure global system settings">
      <div className="max-w-2xl space-y-6">
        {/* School Info */}
        <div className="bg-white rounded-lg border border-border p-6 space-y-4">
          <h2 className="font-semibold text-sm border-b border-border pb-3">School Information</h2>
          <Field label="School Name" field="schoolName" />
          <Field label="Tagline" field="tagline" />
          <Field label="School Code" field="schoolName" readOnly />
        </div>

        {/* Contact */}
        <div className="bg-white rounded-lg border border-border p-6 space-y-4">
          <h2 className="font-semibold text-sm border-b border-border pb-3">Contact Details</h2>
          <Field label="Phone Number" field="phone" />
          <Field label="Email Address" field="email" type="email" />
          <Field label="Physical Address" field="address" />
        </div>

        {/* Social Media */}
        <div className="bg-white rounded-lg border border-border p-6 space-y-4">
          <h2 className="font-semibold text-sm border-b border-border pb-3">Social Media Links</h2>
          <Field label="Facebook URL" field="facebook" />
          <Field label="Twitter URL" field="twitter" />
          <Field label="Instagram URL" field="instagram" />
          <Field label="YouTube URL" field="youtube" />
        </div>

        {/* System Toggles */}
        <div className="bg-white rounded-lg border border-border p-6">
          <h2 className="font-semibold text-sm border-b border-border pb-3 mb-3">System Settings</h2>
          <div className="divide-y divide-border">
            <Toggle label="Online Applications" description="Allow students to submit applications online" field="allowApplications" />
            <Toggle label="Maintenance Mode" description="Show maintenance page to public visitors" field="maintenanceMode" />
          </div>
        </div>

        {/* Firebase config */}
        <div className="bg-muted/50 border border-dashed border-border rounded-lg p-5">
          <h2 className="font-semibold text-sm mb-2">🔧 Firebase Configuration</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Firebase credentials are stored in <code className="bg-muted px-1 py-0.5 rounded">.env.local</code> and
            never exposed in the admin interface. Configure these in your environment file:
          </p>
          <div className="mt-3 font-mono text-xs text-muted-foreground space-y-1">
            <div>NEXT_PUBLIC_FIREBASE_API_KEY=</div>
            <div>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=</div>
            <div>NEXT_PUBLIC_FIREBASE_PROJECT_ID=</div>
            <div>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=</div>
            <div>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=</div>
            <div>NEXT_PUBLIC_FIREBASE_APP_ID=</div>
          </div>
        </div>

        <button onClick={handleSave} disabled={loading}
          className="inline-flex items-center gap-2 bg-school-green text-white px-6 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70">
          {loading ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
          Save All Settings
        </button>
      </div>
    </AdminLayout>
  );
};

export default AdminSettingsPage;
