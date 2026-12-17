import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Guitar, Heart, MapPin, MessageSquare, Music2, Phone, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { meta } from "@/components/InfoPage";
import { useMutation } from "@tanstack/react-query";
import { useStore } from "@/lib/store";
import { lessonInquirySchema } from "@/lib/lesson-inquiry";
import acousticGuitar from "@/assets/lessons-acoustic-guitar.png.asset.json";
import electricGuitar from "@/assets/lessons-electric-guitar.png.asset.json";
import shareImage from "@/assets/guitar-lessons-share.jpg.asset.json";
import { siteUrl } from "@/lib/site";

const SHARE_IMAGE = siteUrl(shareImage.url);
const BASE_HEAD = meta("Beginner Guitar Lessons in Edmonton for Kids & Adults", "Patient, step-by-step guitar lessons in southwest & southeast Edmonton. Watt home studio from $25, or in-home in Watt, Summerside, Aurora & Charlesworth.", "/lessons");

export const Route = createFileRoute("/lessons")({
  head: () => ({
    ...BASE_HEAD,
    meta: [
      ...BASE_HEAD.meta.filter(tag => !("name" in tag && tag.name === "twitter:card")),
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: "Bespoke Music guitar lessons for kids and adults — $25 30-minute lesson, beginners welcome, SW & SE Edmonton" },
      { name: "twitter:image", content: SHARE_IMAGE },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MusicSchool",
        name: "Bespoke Music Guitar Lessons",
        url: "https://bespokemusic.app/lessons",
        telephone: "+1-780-263-8028",
        priceRange: "$25–$35 per 30-minute lesson",
        address: { "@type": "PostalAddress", addressLocality: "Edmonton", addressRegion: "AB", addressCountry: "CA" },
        areaServed: AREAS.map(name => ({ "@type": "Place", name: `${name}, Edmonton, AB` })),
      }),
    }],
  }),
  component: Lessons,
});

const AREAS = ["Watt", "Summerside", "Aurora", "Charlesworth"];

const KIDS = [
  ["Screen-free focus", "Hands on a real instrument, one chord at a time."],
  ["Confidence from small wins", "A clear chord. A smooth change. A first full song."],
  ["Coordination and listening", "Both hands, a steady beat and careful ears working together."],
  ["Music that feels like theirs", "Songs they enjoy keep practice from feeling like a chore."],
] as const;

const ADULTS = [
  ["A way to unwind", "A few minutes of strumming is a welcome break from work and screens."],
  ["Songs sooner than you’d think", "Many well-loved songs use just a handful of chords."],
  ["Something new to learn", "Keep learning at any age — it’s never too late to start."],
  ["No exams, no judgement", "Learn the songs you love, purely for your own enjoyment."],
] as const;

const EXPECT = [
  ["Come every week", "One 30-minute lesson a week. Steady lessons build on each other — skipping weeks means starting over."],
  ["Practise a little at home", "A few minutes on most days does more than one long session. Students who practise between lessons learn much faster."],
  ["Have a guitar at home", "You’ll need one to practise on. Not sure what to buy? Ask us first."],
  ["Give it time", "Sore fingertips and slow chord changes are normal at first. Progress shows over weeks, not days."],
] as const;

function Lessons() {
  return <article className="mx-auto max-w-5xl">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground"><MapPin className="size-4" /> Southwest & southeast Edmonton</span>
      <div className="flex flex-wrap items-center gap-3"><a href="#lesson-inquiry" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground">Ready to sign up? <ArrowRight className="size-4" /></a><Link to="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary">Open Songbook <ArrowRight className="size-4" /></Link></div>
    </div>

    <section className="overflow-hidden rounded-3xl border border-border bg-secondary/45 p-6 sm:p-10 lg:p-12">
      <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Bespoke Music · Guitar lessons</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">Beginner guitar lessons in Edmonton <span className="text-primary">for kids & adults.</span></h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">Patient, step-by-step lessons on acoustic or electric guitar. Learn the songs you love — no experience needed, no exam pressure.</p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">{["Guitar fundamentals", "Chords, strumming & rhythm", "Your favourite songs"].map(item => <li key={item} className="flex items-center gap-2"><Check className="size-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-full px-6"><a href="#lesson-inquiry">Check Availability <ArrowRight /></a></Button>
            <Button asChild variant="outline" className="h-12 rounded-full px-6"><a href="sms:+17802638028"><MessageSquare /> Text Us</a></Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">Mon–Fri after 5:00 PM · Parents welcome to stay</p>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-soft sm:p-8" aria-labelledby="intro-lesson">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Start with one lesson</p>
          <h2 id="intro-lesson" className="mt-2 font-display text-2xl font-semibold">$25 introductory lesson</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">{["30 minutes at our Watt home studio", "Meet your instructor and try your first chords", "No monthly commitment"].map(item => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>)}</ul>
          <a href="#lesson-inquiry" className="mt-5 inline-flex min-h-11 items-center gap-2 font-medium text-primary">Ask about an intro lesson <ArrowRight className="size-4" /></a>
        </div>
      </div>
    </section>

    <section className="mt-12" aria-labelledby="lesson-options">
      <h2 id="lesson-options" className="font-display text-3xl font-semibold">Simple rates. Close to home.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 pl-28 sm:pl-32">
          <img src={acousticGuitar.url} alt="" width={192} height={610} loading="lazy" className="pointer-events-none absolute bottom-0 left-0 w-24 select-none sm:w-28" />
          <h3 className="font-display text-xl font-semibold">Watt home studio</h3>
          <p className="mt-4 text-3xl font-semibold">$25 <span className="text-sm font-normal text-muted-foreground">/ 30-minute lesson</span></p>
          <p className="mt-3 text-sm text-muted-foreground">Southwest Edmonton, near Ellerslie. Open to students from anywhere in the city. After your intro lesson: minimum 4 lessons per month.</p>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 pr-28 sm:pr-32">
          <img src={electricGuitar.url} alt="" width={180} height={438} loading="lazy" className="pointer-events-none absolute bottom-0 right-0 w-24 select-none sm:w-28" />
          <h3 className="font-display text-xl font-semibold">In your home</h3>
          <p className="mt-4 text-3xl font-semibold">$120 <span className="text-sm font-normal text-muted-foreground">/ month · 4 × 30-minute lessons</span></p>
          <p className="mt-3 text-sm text-muted-foreground">Prepaid. Single lesson: $35. Minimum 4 lessons per month. Available only in:</p>
          <ul className="mt-3 flex flex-wrap gap-2">{AREAS.map(area => <li key={area} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/45 px-3 py-1.5 text-sm font-medium"><MapPin className="size-3.5 text-primary" aria-hidden="true" />{area}</li>)}</ul>
        </div>
      </div>
    </section>

    <section className="mt-12" aria-labelledby="guitar-benefits">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Why learn guitar?</p>
      <h2 id="guitar-benefits" className="mt-2 font-display text-3xl font-semibold">Good for kids. Good for grown-ups.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Benefits icon={Smile} title="For kids & teens" items={KIDS} />
        <Benefits icon={Heart} title="For adults" items={ADULTS} />
      </div>
      <div className="mt-4 rounded-2xl bg-secondary/55 p-6">
        <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><Guitar className="size-5 text-primary" aria-hidden="true" /> A hobby you keep for life</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">You never age out of guitar. It goes wherever you go — the living room, a campfire, a family gathering — and what you learn as a beginner keeps paying off for decades.</p>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Research has linked music study with attention, memory and listening skills (<a className="underline" href="https://files.rcmusic.com/sites/default/files/files/RCM_MusicEducationBenefits.pdf" target="_blank" rel="noopener noreferrer">Royal Conservatory of Music overview, 2014</a>). Results vary from person to person. Bespoke Music is independent and not affiliated with The Royal Conservatory of Music.</p>
    </section>

    <section className="mt-12 rounded-3xl border border-border bg-secondary/45 p-6 sm:p-8" aria-labelledby="what-to-expect">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Before you sign up</p>
      <h2 id="what-to-expect" className="mt-2 font-display text-3xl font-semibold">What to expect — and what we ask.</h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">Guitar rewards steady effort. Lessons work best when you:</p>
      <ol className="mt-6 grid gap-5 sm:grid-cols-2">{EXPECT.map(([title, text]) => <li key={title} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" /><div><h3 className="font-semibold">{title}</h3><p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p></div></li>)}</ol>
      <p className="mt-6 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"><strong className="text-foreground">Probably not the right fit</strong> if you’re looking for occasional drop-in lessons, exam or grade preparation, or advanced technique. Our lessons are for beginners who want to learn at their own pace.</p>
    </section>

    <section className="mt-12 grid gap-4 md:grid-cols-2">
      <div className="rounded-2xl border border-border bg-card p-6">
        <Heart className="mb-3 size-6 text-primary" aria-hidden="true" />
        <h2 className="font-display text-2xl font-semibold">A patient teacher, nearby.</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Lessons are led by Charles Magno, who holds a Bachelor of Secondary Education. Expect clear explanations, encouragement and a pace that suits you.</p>
        <p className="mt-3 text-sm text-muted-foreground">Parents are welcome to stay. New home-studio students: please bring photo ID to the first lesson.</p>
      </div>
      <div className="rounded-2xl border border-primary/30 bg-card p-6">
        <Music2 className="mb-3 size-6 text-primary" aria-hidden="true" />
        <h2 className="font-display text-2xl font-semibold">Keep track of every song you learn.</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Students use our free Bespoke Music songbook between lessons:</p>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">{["Your lesson songs — chords, lyrics and tabs — saved in one place", "Playlists for what you’re learning now and what you’ve finished", "Built-in tuner and hands-free auto-scroll for practice"].map(item => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />{item}</li>)}</ul>
        <Link to="/" className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-primary">Try the Songbook <ArrowRight className="size-4" /></Link>
      </div>
    </section>

    <Inquiry />

    <section className="mt-10 space-y-4 text-sm"><h2 className="font-display text-2xl font-semibold">Quick answers</h2><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do I need experience?</summary><p className="mt-3 text-muted-foreground">No. Complete beginners are welcome — kids and adults.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do you come to my neighbourhood?</summary><p className="mt-3 text-muted-foreground">In-home lessons are only in Watt, Summerside, Aurora and Charlesworth. Everyone else is welcome at our Watt home studio.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do I need my own guitar?</summary><p className="mt-3 text-muted-foreground">Yes, for practising at home. Ask us if you’d like a beginner-friendly suggestion.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">How do I book?</summary><p className="mt-3 text-muted-foreground">Send the form with your preferred weekday evenings. We’ll reply with openings. Your time is confirmed only after we reply.</p></details></section>
  </article>;
}

function Benefits({ icon: Icon, title, items }: { icon: typeof Smile; title: string; items: readonly (readonly [string, string])[] }) {
  return <div className="rounded-2xl border border-border bg-card p-6">
    <h3 className="flex items-center gap-2 font-display text-xl font-semibold"><Icon className="size-5 text-primary" aria-hidden="true" />{title}</h3>
    <ul className="mt-4 space-y-3">{items.map(([name, text]) => <li key={name} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-primary" aria-hidden="true" /><p className="text-sm leading-relaxed text-muted-foreground"><strong className="text-foreground">{name}.</strong> {text}</p></li>)}</ul>
  </div>;
}

function Inquiry() {
  const [error, setError] = useState("");
  const { submitLessonInquiry } = useStore();
  const submission = useMutation({ mutationFn: submitLessonInquiry });
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = lessonInquirySchema.safeParse(data);
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Please check your answers."); return; }
    setError(""); submission.mutate(result.data);
  }
  return <section id="lesson-inquiry" className="mt-12 scroll-mt-28 rounded-3xl border border-border bg-card p-6 sm:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Let’s find your starting point</p><h2 className="mt-2 font-display text-3xl font-semibold">Sign up for lesson availability.</h2><p className="mt-3 text-muted-foreground">Takes about a minute. Tell us when you’re free and we’ll reply with openings.</p>
    <p className="mt-3 text-sm text-muted-foreground">Lessons run Monday to Friday, from 5:00 PM onwards (Edmonton time).</p>
    <form onSubmit={prepare} onChange={() => { if (!submission.isPending) submission.reset(); }} className="mt-6 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="lesson-name">Your name *</Label><Input id="lesson-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="h-12" /></div><div className="space-y-2"><Label htmlFor="lesson-phone">Phone number *</Label><Input id="lesson-phone" name="phone" type="tel" required maxLength={25} autoComplete="tel" placeholder="Include your area code" className="h-12" /></div></div>
      <div className="space-y-2"><Label htmlFor="lesson-email">Email (optional)</Label><Input id="lesson-email" name="email" type="email" maxLength={254} autoComplete="email" className="h-12" /></div>
      <Choices name="student" legend="Who are lessons for?" options={["My child", "Myself", "Family"]} />
      <Choices name="level" legend="Guitar experience" options={["No experience yet", "Know a few chords", "Returning after a break"]} />
      <div><Choices name="location" legend="Where would you like lessons?" options={["Watt home studio", "In-home lessons"]} /><p className="mt-2 text-xs text-muted-foreground">In-home lessons are available only in Watt, Summerside, Aurora and Charlesworth.</p></div>
      <Choices name="goal" legend="What would you like to learn?" options={["Play favourite songs", "Chords and strumming", "Learn for fun", "Not sure yet"]} />
      <div className="space-y-2"><Label htmlFor="lesson-availability">Your preferred days & times *</Label><Input id="lesson-availability" name="availability" required minLength={2} maxLength={200} placeholder="e.g. Tuesday or Thursday after 6:00 PM" className="h-12" /><p className="text-xs text-muted-foreground">Mon–Fri, from 5:00 PM onwards. Share a few options if you can.</p></div>
      <div className="space-y-2"><Label htmlFor="lesson-note">Student’s age or anything else (optional)</Label><Textarea id="lesson-note" name="note" maxLength={500} rows={3} /></div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <p className="text-sm text-muted-foreground">Sent privately to Bespoke Music. No payment or account needed. This is an inquiry, not a confirmed booking.</p>
      <Button type="submit" disabled={submission.isPending || submission.isSuccess} className="h-12 w-full rounded-full sm:w-auto sm:px-6"><MessageSquare /> {submission.isPending ? "Sending…" : submission.isSuccess ? "Inquiry Sent" : "Send Lesson Inquiry"}</Button>
      {submission.isError && <p role="alert" className="text-sm text-destructive">{submission.error.message}</p>}
      {submission.isSuccess && <div role="status" className="rounded-xl border border-primary/30 bg-secondary p-4"><p className="font-semibold">Thanks! Your lesson inquiry has been sent.</p><p className="mt-2 text-sm">We’ll get back to you about openings that match your availability. No lesson is booked until we confirm it with you.</p></div>}
    </form>
    <a href="tel:+17802638028" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"><Phone className="size-4" /> Prefer to call? 780-263-8028</a>
  </section>;
}

function Choices({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return <fieldset><legend className="mb-2 text-sm font-medium">{legend} *</legend><div className="flex flex-wrap gap-2">{options.map(option => <label key={option} className="cursor-pointer"><input type="radio" name={name} value={option} required className="peer sr-only" /><span className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2">{option}</span></label>)}</div></fieldset>;
}