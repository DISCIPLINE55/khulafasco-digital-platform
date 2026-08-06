import React, { useState } from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { SCHOOL } from '@/data/school';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { useCMS } from '@/contexts/CMSContext';

const ContactPage: React.FC = () => {
  const { submitContact } = useCMS();
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await submitContact({ ...form, status: 'new' });
      setSent(true);
      toast.success('Message sent! We will respond within 24–48 hours.');
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <PublicLayout>
      <PageMeta
        title="Contact Us"
        description="Get in touch with Al-Khulafau Arashiduun Islamic Senior High School. Find our address, phone number, email, and send us a message directly."
        path="/contact"
      />
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Contact Us</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Get in <span className="text-school-green">Touch</span>
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              We'd love to hear from you. Reach out with enquiries, admissions questions or any other matter.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6 opacity-0 intersect:opacity-100 transition duration-700">
              <div>
                <h2 className="text-xl font-bold mb-5">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone size={14} className="text-school-green" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-medium mb-0.5">Phone</div>
                      <a href={`tel:${SCHOOL.phone}`} className="text-sm font-medium hover:text-school-green transition-colors">{SCHOOL.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail size={14} className="text-school-green" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-medium mb-0.5">Email</div>
                      <a href={`mailto:${SCHOOL.email}`} className="text-sm font-medium hover:text-school-green transition-colors">{SCHOOL.email}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin size={14} className="text-school-green" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground font-medium mb-0.5">Location</div>
                      <address className="text-sm not-italic leading-relaxed text-muted-foreground">
                        {SCHOOL.town}<br />
                        {SCHOOL.district}<br />
                        {SCHOOL.region}, {SCHOOL.country}
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Follow Us</div>
                <div className="flex items-center gap-3">
                  {[
                    { icon: Facebook, href: SCHOOL.social.facebook, label: 'Facebook' },
                    { icon: Twitter, href: SCHOOL.social.twitter, label: 'Twitter' },
                    { icon: Instagram, href: SCHOOL.social.instagram, label: 'Instagram' },
                    { icon: Youtube, href: SCHOOL.social.youtube, label: 'YouTube' },
                  ].map(({ icon: Icon, href, label }) => (
                    <a key={label} href={href} aria-label={label}
                      className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:border-school-green hover:text-school-green transition-colors">
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Office Hours</div>
                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <div className="flex justify-between"><span>Monday – Friday</span><span>7:00 AM – 5:00 PM</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span>8:00 AM – 12:00 PM</span></div>
                  <div className="flex justify-between text-muted-foreground/50"><span>Sunday</span><span>Closed</span></div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 opacity-0 intersect:opacity-100 transition duration-700 delay-100">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <CheckCircle size={48} className="text-school-green mb-4" />
                  <h3 className="text-xl font-bold mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground text-sm max-w-sm">
                    Thank you for contacting us. We will get back to you within 24–48 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="mt-6 text-school-green text-sm font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white border border-border rounded-lg p-6 md:p-8 space-y-5">
                  <h2 className="text-xl font-bold mb-1">Send Us a Message</h2>
                  <p className="text-sm text-muted-foreground">We typically respond within 24–48 business hours.</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Full Name *</label>
                      <input required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                        className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="Your full name" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Email Address *</label>
                      <input type="email" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                        className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="your@email.com" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Phone Number</label>
                      <input value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                        className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="055 000 0000" />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold mb-1.5">Subject *</label>
                      <select required value={form.subject} onChange={e => setForm(f => ({...f, subject: e.target.value}))}
                        className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 bg-white">
                        <option value="">Select subject</option>
                        <option>Admissions Enquiry</option>
                        <option>Academic Information</option>
                        <option>Boarding Information</option>
                        <option>Fee Enquiry</option>
                        <option>General Enquiry</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1.5">Message *</label>
                    <textarea rows={5} required value={form.message} onChange={e => setForm(f => ({...f, message: e.target.value}))}
                      className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                      placeholder="Write your message here..." />
                  </div>
                  <button type="submit" disabled={loading}
                    className="inline-flex items-center justify-center gap-2 bg-school-green text-white px-8 py-3 rounded font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-70">
                    {loading && <Loader2 size={14} className="animate-spin" />}
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-80 w-full">
        <iframe
          title="School Location"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyB_LJOYJL-84SMuxNB7LtRGhxEQLjswvy0&q=Ekumfi+Twa+Ekumfi+District+Central+Region+Ghana&language=en&region=GH`}
          allowFullScreen
        />
      </section>
    </PublicLayout>
  );
};

export default ContactPage;
