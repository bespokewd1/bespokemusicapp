import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowDown, ArrowUp, GripVertical, ListMusic, type LucideIcon } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Playlist } from '@/lib/store';
import { useT } from '@/lib/i18n';

export function SortablePlaylist({ playlist, index, total, disabled, reordering, titles, image, icon: Icon = ListMusic, onMove }: { playlist: Playlist; index: number; total: number; disabled: boolean; reordering: boolean; titles: string; image: string; icon?: LucideIcon; onMove: (direction: -1 | 1) => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: playlist.id, disabled });
  const { t } = useT();
  const count = t(playlist.songIds.length === 1 ? '{n} song' : '{n} songs', { n: playlist.songIds.length });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <article ref={setNodeRef} data-playlist-id={playlist.id} style={style} className={cn('min-w-0', isDragging && 'z-20 opacity-80')}>
      {/* Mobile: compact text cells so every playlist is visible at a glance */}
      <div className="sm:hidden">
        {reordering ? (
          <div className="flex min-h-11 min-w-0 items-center gap-0.5 rounded-lg border border-border bg-card px-1.5 py-1.5 shadow-soft">
            <span className="min-w-0 flex-1 truncate text-[13px] font-semibold leading-tight" title={playlist.name}>{playlist.name}</span>
            <Button variant="ghost" size="icon" disabled={disabled || index === 0} aria-label={`Move ${playlist.name} up`} title="Move up" onClick={() => onMove(-1)} className="h-7 w-7 shrink-0 text-muted-foreground hover:text-foreground"><ArrowUp className="h-3.5 w-3.5" /></Button>
            <Button variant="ghost" size="icon" disabled={disabled || index === total - 1} aria-label={`Move ${playlist.name} down`} title="Move down" onClick={() => onMove(1)} className="h-7 w-7 shrink-0 text-muted-foreground hover:text-foreground"><ArrowDown className="h-3.5 w-3.5" /></Button>
          </div>
        ) : (
          <Link to="/playlists/$id" params={{ id: playlist.id }} className="flex min-h-11 min-w-0 flex-col justify-center gap-0.5 rounded-lg border border-border bg-card px-2 py-1.5 shadow-soft">
            <span className="flex min-w-0 items-center gap-1.5">
              <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
              <span className="truncate text-[13px] font-semibold leading-tight" title={playlist.name}>{playlist.name}</span>
            </span>
            <span className="truncate pl-5 text-[10px] text-muted-foreground">{count}</span>
          </Link>
        )}
      </div>

      {/* Desktop & tablet: image-backed card */}
      <div className={cn('relative isolate hidden min-w-0 overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-shadow hover:shadow-lift sm:block', isDragging && 'z-20 ring-2 ring-primary opacity-80')}>
        <img src={image} alt="" width={1088} height={608} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105" />
        <span className="absolute inset-0 -z-10 bg-gradient-to-t from-playlist-scrim/95 via-playlist-scrim/65 to-playlist-scrim/30" />
        <div className="flex items-center justify-between p-2 text-playlist-foreground">
          <Button variant="ghost" size="icon" disabled={disabled} {...attributes} {...listeners} aria-label={`Reorder ${playlist.name}`} title={`Reorder ${playlist.name}`} className="h-11 w-11 cursor-grab touch-none text-playlist-foreground hover:bg-playlist-foreground/15 hover:text-playlist-foreground active:cursor-grabbing"><GripVertical className="h-5 w-5" /></Button>
          <div className="flex">
            <Button variant="ghost" size="icon" disabled={disabled || index === 0} aria-label={`Move ${playlist.name} up`} title="Move up" onClick={() => onMove(-1)} className="h-11 w-11 text-playlist-foreground hover:bg-playlist-foreground/15 hover:text-playlist-foreground"><ArrowUp className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" disabled={disabled || index === total - 1} aria-label={`Move ${playlist.name} down`} title="Move down" onClick={() => onMove(1)} className="h-11 w-11 text-playlist-foreground hover:bg-playlist-foreground/15 hover:text-playlist-foreground"><ArrowDown className="h-4 w-4" /></Button>
          </div>
        </div>
        <Link to="/playlists/$id" params={{ id: playlist.id }} className="flex min-h-36 items-end gap-3 p-4 text-playlist-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:min-h-36 md:p-6 lg:min-h-44">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-card/90 text-primary"><Icon className="h-5 w-5" /></span>
          <div className="min-w-0">
            <h3 className="break-words font-display text-xl font-semibold md:text-2xl">{playlist.name}</h3>
            <p className="break-words text-sm opacity-90">{playlist.description}</p>
            <p className="mt-1 text-xs opacity-90">{count}</p>
            {titles && <p className="mt-1 truncate text-xs opacity-80">{titles}</p>}
          </div>
        </Link>
      </div>
    </article>
  );
}
