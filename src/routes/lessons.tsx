import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Check, Guitar, Heart, MapPin, MessageSquare, Music2, Phone, Smile, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { meta } from "@/components/InfoPage";
import { lessonInquirySchema, lessonSms } from "@/lib/lesson-inquiry";

export const Route = createFileRoute("/lessons")({
  head: () => ({
    ...meta("Beginner Guitar Lessons in Edmonton for Kids & Adults", "Patient, step-by-step guitar lessons in southwest & southeast Edmonton. Watt home studio from $25, or in-home in Watt, Summerside, Aurora & Charlesworth.", "/lessons"),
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

const BENEFITS = [
  { icon: Brain, title: "A workout for the whole brain", text: "Playing an instrument combines listening, reading and fine finger movement at once — researchers describe it as an intense multisensory experience." },
  { icon: Sparkles, title: "Linked to sharper thinking in kids", text: "A 2022 review of 34 studies covering nearly 6,000 children and teens found learning an instrument was associated with gains in thinking skills and school achievement." },
  { icon: Heart, title: "It’s never too late to start", text: "In one study, adults aged 61–85 with no musical background improved their verbal memory after just four months of instrument training." },
  { icon: Smile, title: "A screen-free skill for life", text: "A guitar goes anywhere. A few chords are enough to play along with thousands of songs — at home, around a campfire or with friends." },
];

function Lessons() {
  return <article className="mx-auto max-w-5xl">
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 text-sm">
      <span className="flex items-center gap-2 text-muted-foreground"><MapPin className="size-4" /> Watt · Summerside · Aurora · Charlesworth</span>
      <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary">Open Songbook <ArrowRight className="size-4" /></Link>
    </div>
    <section className="overflow-hidden rounded-3xl border border-border bg-secondary/45 p-6 sm:p-10 lg:p-12">
      <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Bespoke Music · Guitar lessons</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">Beginner guitar lessons in Edmonton <span className="text-primary">for kids & adults.</span></h1>
          <p className="mt-5 text-lg font-medium">Play your first favourite song — patiently, step by step, with no exam pressure.</p>
          <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">Learn acoustic or electric guitar at our Watt home studio in southwest Edmonton, or in your own home in Watt, Summerside, Aurora or Charlesworth. No experience needed.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button asChild className="h-12 rounded-full px-6"><a href="#lesson-inquiry">Check Availability <ArrowRight /></a></Button>
            <Button asChild variant="outline" className="h-12 rounded-full px-6"><a href="sms:+17802638028"><MessageSquare /> Text Us</a></Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">From $25 per 30-minute lesson · Mon–Fri after 5:00 PM · Parents welcome</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
          <Guitar className="mb-6 size-12 text-primary" strokeWidth={1.3} aria-hidden="true" />
          <p className="font-display text-2xl font-semibold">Your first chord.<br />Your favourite song.</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">{["Get comfortable holding and tuning your guitar", "Build chords and a steady strumming rhythm", "Put it together with songs you enjoy"].map(item => <li key={item} className="flex gap-3"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{item}</li>)}</ul>
        </div>
      </div>
    </section>

    <section className="mt-12" aria-labelledby="lesson-options">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">A place to start</p>
      <h2 id="lesson-options" className="mt-2 font-display text-3xl font-semibold">Choose where you learn.</h2>
      <p className="mt-3 text-sm text-muted-foreground">Lesson hours: Monday to Friday, from 5:00 PM onwards (Edmonton time). Share your preferred days and times, and we’ll get back to you with available openings.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h3 className="font-display text-xl font-semibold">Watt home studio</h3><p className="mt-2 text-sm text-muted-foreground">Our home studio in southwest Edmonton, near Ellerslie.</p>
          <p className="mt-5 text-3xl font-semibold">$25 <span className="text-sm font-normal text-muted-foreground">/ 30-minute lesson</span></p>
          <p className="mt-3 text-sm text-muted-foreground">Minimum 4 lessons per month. Message first for availability.</p>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-card p-6">
          <h3 className="font-display text-xl font-semibold">In your home</h3><p className="mt-2 text-sm text-muted-foreground">We come to you in Watt, Summerside, Aurora or Charlesworth.</p>
          <p className="mt-5 text-3xl font-semibold">$120 <span className="text-sm font-normal text-muted-foreground">/ month</span></p>
          <p className="mt-3 text-sm text-muted-foreground">Prepaid package of 4 × 30-minute lessons. Single lesson: $35. Minimum 4 lessons per month.</p>
        </div>
      </div>
    </section>

    <section className="mt-12 rounded-3xl border border-border bg-secondary/45 p-6 sm:p-8" aria-labelledby="lesson-areas">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Close to home</p>
      <h2 id="lesson-areas" className="mt-2 font-display text-3xl font-semibold">Where we teach in Edmonton.</h2>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">We keep in-home lessons to four neighbourhoods near our studio, so we arrive on time and never rush your lesson.</p>
      <ul className="mt-5 flex flex-wrap gap-2">{AREAS.map(area => <li key={area} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium"><MapPin className="size-4 text-primary" aria-hidden="true" />{area}</li>)}</ul>
      <p className="mt-5 text-sm text-muted-foreground"><strong className="text-foreground">Live somewhere else in Edmonton?</strong> We don’t travel outside these four areas, but you’re welcome at our Watt home studio, near Ellerslie in southwest Edmonton.</p>
    </section>

    <section className="mt-12" aria-labelledby="guitar-benefits">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Why learn guitar?</p>
      <h2 id="guitar-benefits" className="mt-2 font-display text-3xl font-semibold">More than a hobby.</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">{BENEFITS.map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl border border-border bg-card p-6"><Icon className="mb-3 size-6 text-primary" aria-hidden="true" /><h3 className="font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}</div>
      <p className="mt-4 text-xs text-muted-foreground">Sources: <a className="underline" href="https://ncbi.nlm.nih.gov/pmc/articles/PMC2996135/" target="_blank" rel="noopener noreferrer">Wan & Schlaug, 2010</a> · <a className="underline" href="https://doi.org/10.1016/j.edurev.2022.100436" target="_blank" rel="noopener noreferrer">Román-Caballero et al., 2022</a> · <a className="underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7927292/" target="_blank" rel="noopener noreferrer">Guo et al., 2020</a>. Research on instrument learning in general; individual results vary.</p>
      <Button asChild className="mt-6 h-12 rounded-full px-6"><a href="#lesson-inquiry">Check Availability <ArrowRight /></a></Button>
    </section>

    <section className="mt-12" aria-labelledby="lesson-steps">
      <h2 id="lesson-steps" className="font-display text-3xl font-semibold">Getting started is simple.</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-3">{[["Tell us when you’re free", "Answer a few quick questions and share your preferred weekday evenings."], ["We reply with openings", "We text you back with lesson times that match — no obligation."], ["Start playing", "Your first lesson covers holding, tuning and your very first chords."]].map(([title, text], i) => <li key={title} className="rounded-2xl border border-border bg-card p-6"><span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">{i + 1}</span><h3 className="mt-4 font-display text-lg font-semibold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></li>)}</ol>
    </section>

    <section className="mt-12 grid gap-8 md:grid-cols-2">
      <div><Heart className="mb-3 size-6 text-primary" /><h2 className="font-display text-2xl font-semibold">Encouragement, not pressure.</h2><p className="mt-3 leading-relaxed text-muted-foreground">We focus on a comfortable start, clear explanations and music you enjoy. Lessons are led by Charles Magno, who holds a Bachelor of Secondary Education.</p><p className="mt-3 text-sm text-muted-foreground">Parents are welcome to stay during a child’s lesson. New home-studio students should bring photo ID to the first lesson.</p></div>
      <div className="rounded-2xl bg-secondary/55 p-6"><Music2 className="mb-3 size-6 text-primary" /><h2 className="font-display text-2xl font-semibold">Keep practising between lessons.</h2><p className="mt-3 leading-relaxed text-muted-foreground">Our Bespoke Music songbook helps you keep your chords, lyrics and tabs together, organise playlists and tune your guitar. Free during Beta — for students and anyone who loves to play.</p><Link to="/" className="mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-primary">Try the Songbook <ArrowRight className="size-4" /></Link></div>
    </section>
    <Inquiry />
    <section className="mt-10 space-y-4 text-sm"><h2 className="font-display text-2xl font-semibold">Before your first lesson</h2><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do I need experience?</summary><p className="mt-3 text-muted-foreground">No. We welcome complete beginners, kids and adults. We start with the basics and move at your pace.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do you come to my neighbourhood?</summary><p className="mt-3 text-muted-foreground">In-home lessons are available only in Watt, Summerside, Aurora and Charlesworth. If you live elsewhere in Edmonton, lessons take place at our Watt home studio in southwest Edmonton, near Ellerslie.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">Do I need my own guitar?</summary><p className="mt-3 text-muted-foreground">Having a guitar to practise on at home helps you progress between lessons. Not sure what to get? Ask us when you message — we’re happy to suggest a beginner-friendly option.</p></details><details className="rounded-xl border border-border p-4"><summary className="cursor-pointer font-medium">How do I book?</summary><p className="mt-3 text-muted-foreground">Lessons run Monday to Friday, from 5:00 PM onwards (Edmonton time). Send your preferred days and times with your real name and phone number. We’ll get back to you with available openings. An inquiry is not a confirmed booking.</p></details></section>
  </article>;
}

function Inquiry() {
  const [error, setError] = useState("");
  const [sms, setSms] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = lessonInquirySchema.safeParse(data);
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Please check your answers."); setSms(""); return; }
    setError(""); setSms(lessonSms(result.data));
  }
  return <section id="lesson-inquiry" className="mt-12 scroll-mt-28 rounded-3xl border border-border bg-card p-6 sm:p-8">
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Let’s find your starting point</p><h2 className="mt-2 font-display text-3xl font-semibold">Check lesson availability.</h2><p className="mt-3 text-muted-foreground">A few quick answers help us plan your first steps. No account needed.</p>
    <p className="mt-3 text-sm text-muted-foreground">FYI: Monday to Friday, from 5:00 PM onwards (Edmonton time). Tell us when you’re available first, and we’ll get back to you with available openings. Your lesson time is confirmed only after we reply.</p>
    <form onSubmit={prepare} onChange={() => setSms("")} className="mt-6 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="lesson-name">Your name *</Label><Input id="lesson-name" name="name" required minLength={2} maxLength={100} autoComplete="name" className="h-12" /></div><div className="space-y-2"><Label htmlFor="lesson-phone">Phone number *</Label><Input id="lesson-phone" name="phone" type="tel" required maxLength={25} autoComplete="tel" placeholder="Include your area code" className="h-12" /></div></div>
      <div className="space-y-2"><Label htmlFor="lesson-email">Email (optional)</Label><Input id="lesson-email" name="email" type="email" maxLength={254} autoComplete="email" className="h-12" /></div>
      <Choices name="student" legend="Who are lessons for?" options={["My child", "Myself", "Family"]} />
      <Choices name="level" legend="Guitar experience" options={["No experience yet", "Know a few chords", "Returning after a break"]} />
      <div><Choices name="location" legend="Where would you like lessons?" options={["Watt home studio", "In-home lessons"]} /><p className="mt-2 text-xs text-muted-foreground">In-home lessons are available only in Watt, Summerside, Aurora and Charlesworth.</p></div>
      <Choices name="goal" legend="What would you like to learn?" options={["Play favourite songs", "Chords and strumming", "Learn for fun", "Not sure yet"]} />
      <div className="space-y-2"><Label htmlFor="lesson-availability">Your preferred days & times *</Label><Input id="lesson-availability" name="availability" required minLength={2} maxLength={200} placeholder="e.g. Tuesday or Thursday after 6:00 PM" className="h-12" /><p className="text-xs text-muted-foreground">Mon–Fri, from 5:00 PM onwards. Share a few options if you can.</p></div>
      <div className="space-y-2"><Label htmlFor="lesson-note">Student’s age or anything else (optional)</Label><Textarea id="lesson-note" name="note" maxLength={500} rows={3} /></div>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <p className="text-sm text-muted-foreground">This prepares a text to 780-263-8028. Your answers are not stored or sent here — you review and send them in your messaging app.</p>
      <Button type="submit" className="h-12 w-full rounded-full sm:w-auto sm:px-6"><MessageSquare /> Prepare My Text</Button>
      {sms && <div role="status" className="rounded-xl border border-primary/30 bg-secondary p-4"><p className="mb-3 text-sm">Your text is ready. Open your messaging app, review it, then tap Send.</p><Button asChild className="h-12 rounded-full"><a href={sms}>Open Text Message <ArrowRight /></a></Button><p className="mt-3 text-xs text-muted-foreground">No texting app on this device? Call us instead. Nothing has been sent yet.</p></div>}
    </form>
    <a href="tel:+17802638028" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"><Phone className="size-4" /> Prefer to call? 780-263-8028</a>
  </section>;
}

function Choices({ name, legend, options }: { name: string; legend: string; options: string[] }) {
  return <fieldset><legend className="mb-2 text-sm font-medium">{legend} *</legend><div className="flex flex-wrap gap-2">{options.map(option => <label key={option} className="cursor-pointer"><input type="radio" name={name} value={option} required className="peer sr-only" /><span className="inline-flex min-h-11 items-center rounded-full border border-border px-4 py-2 text-sm transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2">{option}</span></label>)}</div></fieldset>;
}