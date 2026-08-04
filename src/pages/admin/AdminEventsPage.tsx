import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import { Plus, Edit2, Trash2, Calendar, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const AdminEventsPage: React.FC = () => {
  const { events, createEvent, updateEvent, deleteEvent } = useCMS();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    title: '', description: '', date: '', time: '', location: '',
    category: 'Academic', status: 'upcoming' as 'upcoming' | 'ongoing' | 'completed',
  });

  const resetForm = () => {
    setForm({ title: '', description: '', date: '', time: '', location: '', category: 'Academic', status: 'upcoming' });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      await updateEvent(editId, form);
      toast.success('Event updated.');
    } else {
      await createEvent({ ...form, imageUrl: '' });
      toast.success('Event created.');
    }
    resetForm();
  };

  const startEdit = (id: string) => {
    const ev = events.find(e => e.id === id);
    if (ev) {
      setForm({ title: ev.title, description: ev.description, date: ev.date, time: ev.time ?? '', location: ev.location, category: ev.category, status: ev.status });
      setEditId(id);
      setShowForm(true);
    }
  };

  const statusBadge = (s: string) => ({
    upcoming: 'bg-primary/10 text-school-green',
    ongoing: 'bg-warning/10 text-warning',
    completed: 'bg-muted text-muted-foreground',
  }[s] ?? 'bg-muted text-muted-foreground');

  return (
    <AdminLayout title="Events Management" subtitle="Manage school events and calendar">
      <div className="flex justify-between items-center mb-5">
        <span className="text-sm text-muted-foreground">{events.length} events total</span>
        <button onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-school-green text-white px-4 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus size={14} /> New Event
        </button>
      </div>

      {/* Event form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-border p-6 max-w-lg w-full shadow-xl max-h-[90dvh] overflow-y-auto">
            <h3 className="font-bold mb-5">{editId ? 'Edit Event' : 'New Event'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Event Title *</label>
                <input required value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Description</label>
                <textarea rows={3} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Date *</label>
                  <input type="date" required value={form.date} onChange={e => setForm(f => ({...f, date: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Time</label>
                  <input value={form.time} onChange={e => setForm(f => ({...f, time: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="e.g. 10:00 AM" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Location</label>
                  <input value={form.location} onChange={e => setForm(f => ({...f, location: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" placeholder="School Hall" />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">Category</label>
                  <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
                    className="w-full px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none">
                    {['Academic', 'Sports', 'Islamic Life', 'Development', 'Ceremony'].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Status</label>
                <select value={form.status} onChange={e => setForm(f => ({...f, status: e.target.value as typeof form.status}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none">
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="flex-1 bg-school-green text-white py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity">
                  {editId ? 'Update' : 'Create'} Event
                </button>
                <button type="button" onClick={resetForm} className="flex-1 border border-border py-2.5 rounded text-sm font-medium hover:bg-muted transition-colors">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Events Table */}
      <div className="bg-white rounded-lg border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted/30">
              <tr>
                {['Event', 'Date', 'Location', 'Category', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left py-3 px-4 font-semibold text-xs uppercase tracking-wide text-muted-foreground whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {events.map(event => (
                <tr key={event.id} className="hover:bg-muted/20 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-medium truncate max-w-48">{event.title}</div>
                    <div className="text-xs text-muted-foreground truncate max-w-48">{event.description.slice(0, 50)}…</div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><Calendar size={11} />{new Date(event.date).toLocaleDateString()}</div>
                    {event.time && <div className="text-xs text-muted-foreground/70 mt-0.5">{event.time}</div>}
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-muted-foreground">
                    <div className="flex items-center gap-1"><MapPin size={11} />{event.location}</div>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap text-sm text-muted-foreground">{event.category}</td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${statusBadge(event.status)}`}>{event.status}</span>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <button onClick={() => startEdit(event.id)} className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-school-green"><Edit2 size={14} /></button>
                      <button onClick={() => setConfirmDelete(event.id)} className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-destructive"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-border p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-bold mb-2">Delete Event?</h3>
            <p className="text-sm text-muted-foreground mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={async () => { await deleteEvent(confirmDelete); setConfirmDelete(null); toast.success('Event deleted.'); }}
                className="flex-1 bg-destructive text-destructive-foreground py-2 rounded text-sm font-medium hover:opacity-90">Delete</button>
              <button onClick={() => setConfirmDelete(null)}
                className="flex-1 border border-border py-2 rounded text-sm font-medium hover:bg-muted">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminEventsPage;
