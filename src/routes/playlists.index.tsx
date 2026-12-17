import { siteUrl } from "@/lib/site";
import { useT } from "@/lib/i18n";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Fragment, useState, useDeferredValue, useRef } from "react";
import { Dumbbell, Guitar, GraduationCap, Mic, Plus, ListMusic, Search, X } from "lucide-react";
import { DndContext, PointerSensor, TouchSensor, KeyboardSensor, useSensor, useSensors, closestCenter } from '@dnd-kit/core';
import { SortableContext, rectSortingStrategy, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import { SortablePlaylist } from '@/components/SortablePlaylist';
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/PageHeader";
import imgPractice from "@/assets/pl-practice.jpg";
import imgAcoustic from "@/assets/pl-acoustic.jpg";
import imgLearn from "@/assets/pl-learn.jpg";
import imgLive from "@/assets/pl-live.jpg";
import { PLAYLIST_TEMPLATES, useStore } from "@/lib/store";

export const Route = createFileRoute("/playlists/")({
  head: () => ({
    meta: [
      { property: "og:url", content: siteUrl("/playlists") },
      { title: "Playlists — Bespoke Music" },
      { name: "description", content: "Organise songs into practice lists, acoustic sets and performance setlists." },
      { property: "og:title", content: "Playlists — Bespoke Music" },
      { property: "og:description", content: "Organise songs into setlists and playlists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: siteUrl("/playlists") }],
  }),
  component: Playlists,
});

const ICONS = { dumbbell: Dumbbell, guitar: Guitar, graduation: GraduationCap, mic: Mic } as const;
const IMAGES = { dumbbell: imgPractice, guitar: imgAcoustic, graduation: imgLearn, mic: imgLive } as const;
const PLAYLIST_REASON = "Sign in to create playlists, save your favourite songs, and keep your music organized.";

function Playlists() {
  const { signedIn, playlists, requireAuth, createPlaylist, getSong, reorderPlaylists } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const [savingOrder, setSavingOrder] = useState(false);
  const [reordering, setReordering] = useState(false);
  const orderBusy = useRef(false);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }), useSensor(TouchSensor, { activationConstraint: { delay: 300, tolerance: 5 } }), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const filtered = playlists.filter(p => p.name.toLocaleLowerCase().includes(deferredQuery.trim().toLocaleLowerCase()));
  const reorder = async (from: string, to: string) => {
    if (query.trim() || orderBusy.current) return;
    orderBusy.current = true; setSavingOrder(true);
    try { await reorderPlaylists(from, to); } finally { orderBusy.current = false; setSavingOrder(false); }
  };
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const { t: tr } = useT();

  const openTemplate = (t: (typeof PLAYLIST_TEMPLATES)[number]) =>
    requireAuth(PLAYLIST_REASON, async () => {
      const id = await createPlaylist(t.name, t.description, t.id);
      if (id) navigate({ to: "/playlists/$id", params: { id } });
    });

  return (
    <div>
      <PageHeader eyebrow={tr("Setlists")} title={tr("Playlists")}>
        <div className="flex items-center gap-2">
        <Button className="h-11 rounded-full" onClick={() => requireAuth(PLAYLIST_REASON, () => setOpen(true))}>
          <Plus className="mr-1 h-4 w-4" /> {tr("New Playlist")}
        </Button>
        {signedIn && <Button variant="outline" className="h-11 rounded-full px-3" aria-label="Search playlists" onClick={() => setSearchOpen(v => !v)}><Search className="h-4 w-4" /><span className="hidden sm:inline">Search</span></Button>}
        </div>
      </PageHeader>
      {signedIn && searchOpen && <div className="mb-5 flex items-center gap-2">
        <Input autoFocus aria-label="Search playlists by name" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search playlists…" className="h-11" />
        <Button variant="ghost" size="icon" aria-label="Clear playlist search" className="h-11 w-11 shrink-0" onClick={() => { setQuery(''); setSearchOpen(false); }}><X className="h-4 w-4" /></Button>
      </div>}

      {signedIn && <section className="mb-8">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">{tr('Your playlists')}</h2>
          {filtered.length > 1 && !query.trim() && <Button variant="ghost" size="sm" className="h-8 shrink-0 px-2 text-xs" aria-pressed={reordering} onClick={() => setReordering(v => !v)}>{reordering ? tr('Done') : tr('Reorder')}</Button>}
        </div>
        {filtered.length ? <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={({ active, over }) => { if (over) void reorder(String(active.id), String(over.id)); }}>
          <SortableContext items={filtered.map(p => p.id)} strategy={rectSortingStrategy}>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 sm:gap-3 md:gap-5">
              {filtered.map((p, i) => {
                const template = PLAYLIST_TEMPLATES.find(t => t.id === p.template);
                const icon = template?.icon ?? 'guitar';
                return <SortablePlaylist key={p.id} playlist={p} index={i} total={filtered.length} image={IMAGES[icon]} icon={ICONS[icon]} disabled={!!query.trim() || savingOrder} reordering={reordering} titles={p.songIds.map(id => getSong(id)?.title).filter(Boolean).join(' · ')} onMove={direction => { const target = filtered[i + direction]; if (target) void reorder(p.id, target.id); }} />;
              })}
            </div>
          </SortableContext>
        </DndContext> : query.trim() ? <p role="status" className="py-8 text-center text-muted-foreground">No playlists match your search.</p> : <Button variant="outline" className="h-auto w-full whitespace-normal rounded-2xl border-dashed p-8" onClick={() => setOpen(true)}><ListMusic className="h-5 w-5" />{tr('Create a custom playlist')}</Button>}
      </section>}

      {!query.trim() && PLAYLIST_TEMPLATES.some(t => !playlists.some(p => p.template === t.id)) && <>
      <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-accent-foreground">{tr("Starter playlists")}</h2>
      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-2 sm:gap-3 md:gap-5">
        {PLAYLIST_TEMPLATES.filter((t) => !playlists.some((p) => p.template === t.id)).map((t) => {
          const Icon = ICONS[t.icon];
          const mine = playlists.find((p) => p.template === t.id);
          const subtitle = mine ? tr(mine.songIds.length === 1 ? "{n} song" : "{n} songs", { n: mine.songIds.length }) : tr(t.description);
          const label = mine?.name ?? tr(t.name);
          return (
            <Fragment key={t.id}>
              <button onClick={() => openTemplate(t)} className="flex min-h-11 min-w-0 flex-col justify-center gap-0.5 rounded-lg border border-border bg-card px-2 py-1.5 text-left shadow-soft sm:hidden">
                <span className="flex min-w-0 items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5 shrink-0 text-primary" />
                  <span className="truncate text-[13px] font-semibold leading-tight" title={label}>{label}</span>
                </span>
                <span className="truncate pl-5 text-[10px] text-muted-foreground">{subtitle}</span>
              </button>
              <button onClick={() => openTemplate(t)} className="group relative isolate hidden min-h-44 items-end overflow-hidden rounded-2xl border border-border text-left shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift sm:flex lg:min-h-56">
                <img src={IMAGES[t.icon]} alt="" width={1088} height={608} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-playlist-scrim/90 via-playlist-scrim/55 to-playlist-scrim/10" />
                <span className="flex w-full min-w-0 items-end gap-3 p-4 text-playlist-foreground md:p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-background/90 text-primary"><Icon className="h-5 w-5" /></span>
                  <span className="min-w-0">
                    <span className="block truncate font-display text-xl font-semibold md:text-2xl">{mine?.name ?? tr(t.name)}</span>
                    <span className="block text-sm opacity-90">{subtitle}</span>
                  </span>
                </span>
              </button>
            </Fragment>
          );
        })}
      </div>
      </>}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-sm rounded-2xl">
          <DialogHeader><DialogTitle className="font-display text-2xl">{tr("New playlist")}</DialogTitle></DialogHeader>
          <form
            className="space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (!name.trim() || busy) return;
              setBusy(true);
              const id = await createPlaylist(name.trim(), desc.trim());
              setBusy(false);
              if (!id) return;
              setOpen(false); setName(""); setDesc("");
              navigate({ to: "/playlists/$id", params: { id } });
            }}
          >
            <Input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder={tr("e.g. Rainy day songs")} className="h-11" maxLength={80} />
            <Input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={tr("Short description (optional)")} className="h-11" maxLength={160} />
            <Button type="submit" disabled={busy} className="h-11 w-full rounded-full">{tr("Create playlist")}</Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
