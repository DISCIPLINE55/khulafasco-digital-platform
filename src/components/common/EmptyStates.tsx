import { Newspaper, CalendarX, Images, InboxIcon } from 'lucide-react';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {icon && (
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4 text-muted-foreground">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-semibold text-foreground mb-1">{title}</h3>
      {description && (
        <p className="text-xs text-muted-foreground max-w-xs">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function NoNewsState() {
  return (
    <EmptyState
      icon={<Newspaper size={22} />}
      title="No articles yet"
      description="News articles will appear here once published by the communications team."
    />
  );
}

export function NoEventsState() {
  return (
    <EmptyState
      icon={<CalendarX size={22} />}
      title="No upcoming events"
      description="Check back soon — events will be listed here when announced."
    />
  );
}

export function NoGalleryState() {
  return (
    <EmptyState
      icon={<Images size={22} />}
      title="No albums yet"
      description="Photo albums will appear here as they are added to the gallery."
    />
  );
}

export function NoMessagesState() {
  return (
    <EmptyState
      icon={<InboxIcon size={22} />}
      title="No messages"
      description="Contact form submissions will appear here."
    />
  );
}
