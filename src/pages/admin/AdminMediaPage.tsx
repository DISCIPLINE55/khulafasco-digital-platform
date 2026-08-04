import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Image, FileText, Film, Upload, Search, Trash2, Copy } from 'lucide-react';
import { toast } from 'sonner';

type MediaType = 'all' | 'images' | 'documents' | 'videos';

interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'document' | 'video';
  size: string;
  url: string;
  uploadedAt: string;
  dimensions?: string;
}

const DEMO_MEDIA: MediaFile[] = [
  { id: '1', name: 'school-crest.png', type: 'image', size: '42 KB', url: 'https://miaoda-conversation-file.s3cdn.medo.dev/user-d9h6v9q0nqww/app-dgk5cynstji9/20260804/school-crest.png_1785824174114.png', uploadedAt: '2026-04-01', dimensions: '512×512' },
  { id: '2', name: 'sports-day-2026.jpg', type: 'image', size: '1.2 MB', url: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_a0261acd-f7ee-499d-894b-ad5fcc433ed6.jpg', uploadedAt: '2026-04-25', dimensions: '1920×1080' },
  { id: '3', name: 'ramadan-programme.jpg', type: 'image', size: '980 KB', url: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_fae2e9d8-ed09-4d6f-a6f9-866abf61bfb6.jpg', uploadedAt: '2026-04-18', dimensions: '1600×900' },
  { id: '4', name: 'computer-lab.jpg', type: 'image', size: '1.5 MB', url: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_d7c13d5b-a5c5-4b1f-88ef-18b97b7dccc1.jpg', uploadedAt: '2026-04-10', dimensions: '1920×1280' },
  { id: '5', name: 'classroom-students.jpg', type: 'image', size: '850 KB', url: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_71d4b93e-0ee9-4bd4-8a60-3da9aa721c52.jpg', uploadedAt: '2026-03-20', dimensions: '1600×1067' },
  { id: '6', name: 'school-campus.jpg', type: 'image', size: '1.8 MB', url: 'https://miaoda-site-img.s3cdn.medo.dev/images/KLing_e5fcd3d9-89d1-454f-9a5d-5f5a8f33594c.jpg', uploadedAt: '2026-03-15', dimensions: '1920×1080' },
  { id: '7', name: 'admissions-form-2026.pdf', type: 'document', size: '245 KB', url: '#', uploadedAt: '2026-02-01' },
  { id: '8', name: 'academic-calendar-2026.pdf', type: 'document', size: '178 KB', url: '#', uploadedAt: '2026-01-15' },
  { id: '9', name: 'prospectus-2026.pdf', type: 'document', size: '2.4 MB', url: '#', uploadedAt: '2026-01-10' },
];

const TABS: { label: string; value: MediaType }[] = [
  { label: 'All Files', value: 'all' },
  { label: 'Images', value: 'images' },
  { label: 'Documents', value: 'documents' },
  { label: 'Videos', value: 'videos' },
];

const AdminMediaPage: React.FC = () => {
  const [media, setMedia] = useState<MediaFile[]>(DEMO_MEDIA);
  const [activeTab, setActiveTab] = useState<MediaType>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filtered = media.filter(f => {
    const matchTab = activeTab === 'all' || (activeTab === 'images' && f.type === 'image') || (activeTab === 'documents' && f.type === 'document') || (activeTab === 'videos' && f.type === 'video');
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  const handleDelete = (id: string) => {
    setMedia(prev => prev.filter(f => f.id !== id));
    setDeleteId(null);
    setSelected(null);
    toast.success('File deleted.');
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url).then(() => toast.success('URL copied to clipboard.')).catch(() => toast.error('Could not copy URL.'));
  };

  const getIcon = (type: string) => {
    if (type === 'image') return <Image size={16} className="text-school-green" />;
    if (type === 'video') return <Film size={16} className="text-school-maroon" />;
    return <FileText size={16} className="text-muted-foreground" />;
  };

  const selectedFile = media.find(f => f.id === selected);

  return (
    <AdminLayout title="Media Library" subtitle="Manage uploaded images, documents, and video files">
      <div className="flex gap-6 h-full">
        {/* Main panel */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            {/* Tabs */}
            <div className="flex items-center gap-1 bg-muted/50 rounded p-0.5">
              {TABS.map(tab => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-colors ${activeTab === tab.value ? 'bg-white text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none">
                <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search files..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-2 text-xs border border-border rounded w-full sm:w-52 focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <label className="inline-flex items-center gap-2 bg-school-green text-white px-3 py-2 rounded text-xs font-medium hover:opacity-90 cursor-pointer transition-opacity shrink-0">
                <Upload size={12} />
                Upload File
                <input type="file" className="sr-only" multiple accept="image/*,.pdf,.doc,.docx" onChange={() => toast.info('File upload requires Firebase Storage integration (Phase 2).')} />
              </label>
            </div>
          </div>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Image size={32} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No files found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filtered.map(file => (
                <button
                  key={file.id}
                  onClick={() => setSelected(selected === file.id ? null : file.id)}
                  className={`group relative rounded-lg border overflow-hidden text-left transition-all ${selected === file.id ? 'border-school-green ring-2 ring-school-green/30' : 'border-border hover:border-school-green/50'}`}
                >
                  {file.type === 'image' ? (
                    <div className="aspect-square bg-muted overflow-hidden">
                      <img
                        src={file.url}
                        alt={file.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={e => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23e5e7eb" width="100" height="100"/%3E%3C/svg%3E'; }}
                      />
                    </div>
                  ) : (
                    <div className="aspect-square bg-muted flex items-center justify-center">
                      {getIcon(file.type)}
                    </div>
                  )}
                  <div className="p-2">
                    <div className="text-xs font-medium truncate">{file.name}</div>
                    <div className="text-xs text-muted-foreground">{file.size}</div>
                  </div>
                </button>
              ))}
            </div>
          )}

          <p className="text-xs text-muted-foreground">{filtered.length} file{filtered.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Detail panel */}
        {selectedFile && (
          <div className="w-64 shrink-0 bg-white border border-border rounded-lg p-4 space-y-4 self-start sticky top-4">
            {selectedFile.type === 'image' ? (
              <div className="aspect-square rounded bg-muted overflow-hidden">
                <img
                  src={selectedFile.url}
                  alt={selectedFile.name}
                  className="w-full h-full object-contain"
                  onError={e => { (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23e5e7eb" width="100" height="100"/%3E%3C/svg%3E'; }}
                />
              </div>
            ) : (
              <div className="aspect-square rounded bg-muted flex items-center justify-center">
                {getIcon(selectedFile.type)}
              </div>
            )}

            <div className="space-y-2 text-xs">
              <div><span className="text-muted-foreground">Name: </span><span className="font-medium break-all">{selectedFile.name}</span></div>
              <div><span className="text-muted-foreground">Size: </span><span>{selectedFile.size}</span></div>
              <div><span className="text-muted-foreground">Type: </span><span className="capitalize">{selectedFile.type}</span></div>
              {selectedFile.dimensions && <div><span className="text-muted-foreground">Dimensions: </span><span>{selectedFile.dimensions}</span></div>}
              <div><span className="text-muted-foreground">Uploaded: </span><span>{selectedFile.uploadedAt}</span></div>
            </div>

            <div className="space-y-2 pt-2 border-t border-border">
              <button
                onClick={() => handleCopyUrl(selectedFile.url)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-border rounded text-xs font-medium hover:bg-muted transition-colors"
              >
                <Copy size={12} /> Copy URL
              </button>
              {deleteId === selectedFile.id ? (
                <div className="space-y-2">
                  <p className="text-xs text-center text-muted-foreground">Delete this file?</p>
                  <div className="flex gap-2">
                    <button onClick={() => setDeleteId(null)} className="flex-1 px-3 py-1.5 border border-border rounded text-xs hover:bg-muted transition-colors">Cancel</button>
                    <button onClick={() => handleDelete(selectedFile.id)} className="flex-1 px-3 py-1.5 bg-destructive text-destructive-foreground rounded text-xs font-medium hover:opacity-90 transition-opacity">Delete</button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setDeleteId(selectedFile.id)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-destructive/50 text-destructive rounded text-xs font-medium hover:bg-destructive/5 transition-colors"
                >
                  <Trash2 size={12} /> Delete File
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminMediaPage;
