import React, { useState } from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { FAQ_ADMISSIONS } from '@/data/mockData';
import { ChevronDown, ChevronUp, CheckCircle, Download, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useCMS } from '@/contexts/CMSContext';

const REQUIREMENTS = [
  'Completed BECE (Basic Education Certificate Examination)',
  'Satisfactory grades in English Language and Mathematics',
  'Birth Certificate (original and photocopy)',
  'BECE Result Slip (original and photocopy)',
  'Two recent passport-sized photographs',
  'Reference letter from previous school',
  'Completed admission application form',
  'Medical certificate (if applicable)',
];

const PROCESS_STEPS = [
  { step: 1, title: 'Obtain Application Form', description: 'Download the form from our website or collect from the admissions office.' },
  { step: 2, title: 'Complete the Form', description: 'Fill in all sections accurately with correct personal and academic information.' },
  { step: 3, title: 'Gather Documents', description: 'Assemble all required documents including BECE results and certificates.' },
  { step: 4, title: 'Submit Application', description: 'Submit completed form and documents online or at the school admissions office.' },
  { step: 5, title: 'Await Confirmation', description: 'Receive confirmation of receipt and processing of your application.' },
  { step: 6, title: 'Admission Decision', description: 'Receive admission decision letter. Successful applicants proceed to registration.' },
];

const AdmissionsPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const { submitContact } = useCMS();

  const [form, setForm] = useState({
    fullName: '', dateOfBirth: '', gender: '', programme: '',
    bece_index: '', parent_name: '', parent_phone: '', parent_email: '',
    previous_school: '', message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact({
        name: form.fullName,
        email: form.parent_email || 'N/A',
        phone: form.parent_phone,
        subject: 'Admission Application',
        message: `Programme: ${form.programme} | BECE Index: ${form.bece_index} | Previous School: ${form.previous_school}`,
        status: 'new',
      });
      toast.success('Application submitted! We will contact you shortly.');
      setForm({ fullName: '', dateOfBirth: '', gender: '', programme: '', bece_index: '', parent_name: '', parent_phone: '', parent_email: '', previous_school: '', message: '' });
    } catch {
      toast.error('Submission failed. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <PageMeta
        title="Admissions"
        description="Apply to AKAIS for the 2026/2027 academic year. Learn about admission requirements, the application process, and available programmes."
        path="/admissions"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Admissions</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Join Our School<br />
              Community
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Begin your journey to academic excellence and Islamic character at Al-Khulafau Arashiduun
              Islamic Senior High School. Applications are open for all four programmes.
            </p>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section id="process" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-12 opacity-0 intersect:opacity-100 transition duration-700">
            <div className="text-xs uppercase tracking-widest text-muted-foreground font-medium mb-2">How to Join</div>
            <h2 className="text-2xl md:text-3xl font-bold">Admission Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROCESS_STEPS.map((step, i) => (
              <div
                key={step.step}
                className="flex gap-4 p-5 rounded-lg border border-border opacity-0 intersect:opacity-100 transition duration-500"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="shrink-0 w-9 h-9 bg-school-green text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section id="requirements" className="section-padding bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="opacity-0 intersect:opacity-100 transition duration-700">
              <h2 className="text-2xl font-bold mb-6">Requirements</h2>
              <ul className="space-y-3">
                {REQUIREMENTS.map((req, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-school-green shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prospectus */}
            <div id="prospectus" className="opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              <div className="bg-white rounded-lg border border-border p-7">
                <h3 className="font-bold text-lg mb-2">School Prospectus</h3>
                <p className="text-sm text-muted-foreground mb-5">
                  Download our school prospectus for complete information about our programmes,
                  facilities, fees and admissions requirements.
                </p>
                <button className="inline-flex items-center gap-2 bg-school-green text-white px-5 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity">
                  <Download size={14} />
                  Download Prospectus (PDF)
                </button>
                <p className="text-xs text-muted-foreground/70 mt-3 italic">[Prospectus document — Pending School Approval]</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="form" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8 opacity-0 intersect:opacity-100 transition duration-700">
              <h2 className="text-2xl font-bold">Apply Online</h2>
              <p className="text-sm text-muted-foreground mt-2">Complete the form below to begin your application.</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5 bg-white border border-border rounded-lg p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Full Name *</label>
                  <input required value={form.fullName} onChange={e => setForm(f => ({...f, fullName: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Applicant's full name" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Date of Birth *</label>
                  <input type="date" required value={form.dateOfBirth} onChange={e => setForm(f => ({...f, dateOfBirth: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Gender *</label>
                  <select required value={form.gender} onChange={e => setForm(f => ({...f, gender: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white">
                    <option value="">Select gender</option>
                    <option>Male</option>
                    <option>Female</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Programme Applied For *</label>
                  <select required value={form.programme} onChange={e => setForm(f => ({...f, programme: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white">
                    <option value="">Select programme</option>
                    <option>General Arts</option>
                    <option>Business</option>
                    <option>Home Economics</option>
                    <option>Agriculture</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">BECE Index Number *</label>
                  <input required value={form.bece_index} onChange={e => setForm(f => ({...f, bece_index: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. 12345678" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Previous School</label>
                  <input value={form.previous_school} onChange={e => setForm(f => ({...f, previous_school: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="JHS attended" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Parent/Guardian Name *</label>
                  <input required value={form.parent_name} onChange={e => setForm(f => ({...f, parent_name: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Parent/Guardian full name" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">Parent Phone *</label>
                  <input required value={form.parent_phone} onChange={e => setForm(f => ({...f, parent_phone: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. 055 000 0000" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">Parent Email</label>
                <input type="email" value={form.parent_email} onChange={e => setForm(f => ({...f, parent_email: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="parent@email.com" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">Additional Information</label>
                <textarea rows={3} value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" placeholder="Any additional information..." />
              </div>
              <button type="submit" disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-school-green text-white py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70">
                {loading && <Loader2 size={14} className="animate-spin" />}
                Submit Application
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="section-padding bg-muted/30">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {FAQ_ADMISSIONS.map((faq, i) => (
              <div key={i} className="bg-white border border-border rounded-lg overflow-hidden opacity-0 intersect:opacity-100 transition duration-500" style={{ transitionDelay: `${i * 60}ms` }}>
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-medium text-sm pr-4">{faq.question}</span>
                  {openFaq === i ? <ChevronUp size={16} className="shrink-0 text-school-green" /> : <ChevronDown size={16} className="shrink-0 text-muted-foreground" />}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 text-sm text-muted-foreground border-t border-border pt-3 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};

export default AdmissionsPage;
