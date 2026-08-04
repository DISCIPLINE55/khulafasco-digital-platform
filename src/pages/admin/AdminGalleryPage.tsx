import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { useCMS } from '@/contexts/CMSContext';
import { Plus, Trash2, Images, Edit2 } from 'lucide-react';
import { toast } from 'sonner';

const CATEGORIES = ['Campus', 'Sports', 'Islamic Life', 'Academics', 'Ceremony', 'General'];

const AdminGalleryPage: React.FC = () => {
  const { albums, createAlbum, updateAlbum, deleteAlbum } = useCMS();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: '', description: '', coverImage: '', category: 'Campus' });

  const resetForm = () => {
    setForm({ title: '', description: '', coverImage: '', category: 'Campus' });
    setEditId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      await updateAlbum(editId, form);
      toast.success('Album updated.');
    } else {
      await createAlbum({ ...form, itemCount: 0, images: [] });
      toast.success('Album created.');
    }
    resetForm();
  };

  const startEdit = (id: string) => {
    const album = albums.find(a => a.id === id);
    if (album) {
      setForm({ title: album.title, description: album.description, coverImage: album.coverImage, category: album.category });
      setEditId(id);
      setShowForm(true);
    }
  };

  return (
    <AdminLayout title="Gallery Management" subtitle="Manage photo albums and media">
      <div className="flex justify-between items-center mb-5">
        <span className="text-sm text-muted-foreground">{albums.length} albums</span>
        <button onClick={() => setShowForm(true)}
          className="inline-flex items-center gap-2 bg-school-green text-white px-4 py-2.5 rounded text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus size={14} /> New Album
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-border p-6 max-w-md w-full shadow-xl">
            <h3 className="font-bold mb-5">{editId ? 'Edit Album' : 'New Album'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">Album Title *</label>
                <input required value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Description</label>
                <textarea rows={2} value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Cover Image URL</label>
                <input value={form.coverImage} onChange={e => setForm(f => ({...f, coverImage: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 font-mono text-xs" placeholder="https://..." />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5">Category</label>
                <select value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
                  className="w-full px-3 py-2.5 border border-border rounded text-sm bg-white focus:outline-none">
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex gap-3">
                <button type="submit" className="flex-1 bg-school-green text-white py-2.5 rounded text-sm font-medium hover:opacity-90">{editId ? 'Update' : 'Create'}</button>
                <button type="button" onClick={resetForm} className="flex-1 border border-border py-2.5 rounded text-sm font-medium hover:bg-muted">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {albums.map(album => (
          <div key={album.id} className="bg-white rounded-lg border border-border overflow-hidden">
            <div className="aspect-video bg-muted overflow-hidden relative">
              {album.coverImage ? (
                <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Images size={32} className="text-muted-foreground/30" />
                </div>
              )}
              <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded">{album.category}</div>
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm mb-0.5">{album.title}</h3>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{album.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{album.itemCount} items</span>
                <div className="flex gap-1">
                  <button onClick={() => startEdit(album.id)} className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-school-green"><Edit2 size={13} /></button>
                  <button onClick={() => setConfirmDelete(album.id)} className="p-1.5 rounded hover:bg-muted transition-colors text-muted-foreground hover:text-destructive"><Trash2 size={13} /></button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {confirmDelete && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg border border-border p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-bold mb-2">Delete Album?</h3>
            <p className="text-sm text-muted-foreground mb-5">All photos in this album will be removed.</p>
            <div className="flex gap-3">
              <button onClick={async () => { await deleteAlbum(confirmDelete); setConfirmDelete(null); toast.success('Album deleted.'); }}
                className="flex-1 bg-destructive text-destructive-foreground py-2 rounded text-sm font-medium">Delete</button>
              <button onClick={() => setConfirmDelete(null)} className="flex-1 border border-border py-2 rounded text-sm font-medium hover:bg-muted">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};

export default AdminGalleryPage;
