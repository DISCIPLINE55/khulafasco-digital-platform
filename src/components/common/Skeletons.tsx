import React from 'react';

// ─── Primitive ────────────────────────────────────────────────────────────────
const Bone: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`animate-pulse bg-muted rounded ${className}`} />
);

// ─── News card skeleton ────────────────────────────────────────────────────────
export const NewsCardSkeleton: React.FC = () => (
  <div className="rounded-lg border border-border overflow-hidden">
    <Bone className="aspect-video w-full" />
    <div className="p-5 space-y-2.5">
      <div className="flex gap-2">
        <Bone className="h-4 w-16" />
        <Bone className="h-4 w-24" />
      </div>
      <Bone className="h-4 w-full" />
      <Bone className="h-4 w-4/5" />
      <Bone className="h-3 w-full" />
      <Bone className="h-3 w-3/4" />
      <Bone className="h-3 w-1/3 mt-3" />
    </div>
  </div>
);

export const NewsGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <NewsCardSkeleton key={i} />
    ))}
  </div>
);

// ─── Event row skeleton ───────────────────────────────────────────────────────
export const EventRowSkeleton: React.FC = () => (
  <div className="flex gap-5 p-5 rounded-lg border border-border">
    <Bone className="shrink-0 w-14 h-14 rounded-lg" />
    <div className="flex-1 space-y-2">
      <Bone className="h-4 w-3/5" />
      <Bone className="h-3 w-full" />
      <Bone className="h-3 w-4/5" />
      <div className="flex gap-3 pt-1">
        <Bone className="h-3 w-16" />
        <Bone className="h-3 w-24" />
      </div>
    </div>
  </div>
);

export const EventListSkeleton: React.FC<{ count?: number }> = ({ count = 4 }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, i) => (
      <EventRowSkeleton key={i} />
    ))}
  </div>
);

// ─── Gallery album skeleton ───────────────────────────────────────────────────
export const AlbumCardSkeleton: React.FC = () => (
  <div className="rounded-lg border border-border overflow-hidden">
    <Bone className="aspect-video w-full" />
    <div className="p-4 space-y-2">
      <Bone className="h-4 w-3/5" />
      <Bone className="h-3 w-4/5" />
    </div>
  </div>
);

export const AlbumGridSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <AlbumCardSkeleton key={i} />
    ))}
  </div>
);

// ─── Empty states ─────────────────────────────────────────────────────────────
interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
    <div className="mb-4 opacity-25">{icon}</div>
    <p className="font-medium text-sm">{title}</p>
    {description && <p className="text-xs mt-1 max-w-xs">{description}</p>}
  </div>
);
