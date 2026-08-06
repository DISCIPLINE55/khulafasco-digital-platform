import React, { useState } from 'react';
import PublicLayout from '@/components/layouts/PublicLayout';
import PageMeta from '@/components/common/PageMeta';
import { AlbumGridSkeleton, EmptyState } from '@/components/common/Skeletons';
import { useCMS } from '@/contexts/CMSContext';
import { X, Play, Images } from 'lucide-react';

const CATEGORIES = ['All', 'Campus', 'Sports', 'Islamic Life', 'Academics', 'Ceremony'];

const GalleryPage: React.FC = () => {
  const { albums, albumsLoading } = useCMS();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = activeCategory === 'All'
    ? albums
    : albums.filter(a => a.category === activeCategory);

  return (
    <PublicLayout>
      {/* Hero */}
      <section className="bg-foreground text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <PageMeta
            title="Gallery"
            description="Browse the AKAIS photo gallery — campus life, sports events, Islamic activities, academic milestones, and memorable school moments."
            path="/gallery"
          />
          <div className="max-w-3xl">
            <div className="text-xs uppercase tracking-widest text-white/50 mb-3">Gallery</div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mb-4">
              Life at <span className="text-school-green">AKAIS</span><br />in Pictures
            </h1>
            <p className="text-white/70 text-base leading-relaxed">
              Explore moments from campus life, sports events, Islamic activities, academic milestones and more.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Albums */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10 opacity-0 intersect:opacity-100 transition duration-700">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-school-green text-white'
                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Albums Grid */}
          {albumsLoading ? (
            <AlbumGridSkeleton count={6} />
          ) : (
            <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((album, index) => (
                <div
                  key={album.id}
                  className="group rounded-lg border border-border overflow-hidden hover:shadow-hover transition-all duration-300 opacity-0 intersect:opacity-100"
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className="relative aspect-video bg-muted overflow-hidden">
                    <img
                      src={album.coverImage}
                      alt={album.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Images size={28} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-0.5 rounded">
                      {album.itemCount} photos
                    </div>
                    <div className="absolute top-3 left-3 bg-school-green text-white text-xs px-2 py-0.5 rounded">
                      {album.category}
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-1">{album.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{album.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <EmptyState
                icon={<Images size={36} />}
                title="No albums in this category yet."
                description="Check back soon as we keep adding photos."
              />
            )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-white/70 transition-colors"
            onClick={() => setLightbox(null)}
          >
            <X size={24} />
          </button>
          <img
            src={lightbox}
            alt="Gallery image"
            className="max-w-full max-h-full object-contain rounded"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </PublicLayout>
  );
};

export default GalleryPage;
