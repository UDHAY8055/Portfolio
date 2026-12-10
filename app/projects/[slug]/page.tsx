import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: `${p.name} case study`, description: p.summary } : {};
}

// One page per project: problem, solution, features, engineering, lessons
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();

  return (
    <main className="max-w-4xl mx-auto px-6 py-14">
      <Link href="/#projects" className="text-sm text-muted hover:text-ink">← All projects</Link>
      <p className="mt-8 text-sm font-medium text-accent tracking-widest">CASE STUDY · {p.year}</p>
      <h1 className="mt-2 font-serif text-5xl sm:text-6xl font-semibold tracking-tight">{p.name}</h1>
      <p className="mt-4 text-xl text-muted leading-relaxed">{p.tagline}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        {p.live && (
          <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark transition">
            Open live site ↗
          </a>
        )}
        {p.code && (
          <a href={p.code} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-white transition">
            View code ↗
          </a>
        )}
      </div>

      {p.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={p.image} alt={`${p.name} preview`} className="mt-10 w-full rounded-3xl border border-line" />
      )}

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {p.stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-white p-5">
            <p className="font-serif text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      <p className="mt-12 text-lg leading-relaxed">{p.summary}</p>

      <div className="mt-12 grid sm:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-white border border-line p-7">
          <h2 className="font-serif text-2xl font-semibold">The problem</h2>
          <p className="mt-3 text-muted leading-relaxed">{p.problem}</p>
        </div>
        <div className="rounded-3xl bg-accent-light p-7">
          <h2 className="font-serif text-2xl font-semibold text-accent-dark">The solution</h2>
          <p className="mt-3 leading-relaxed">{p.solution}</p>
        </div>
      </div>

      <h2 className="mt-16 font-serif text-3xl font-semibold">What it does</h2>
      <div className="mt-6 grid sm:grid-cols-2 gap-5">
        {p.features.map((f) => (
          <div key={f.title} className="rounded-2xl border border-line bg-white p-6">
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-2 text-muted leading-relaxed">{f.text}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-3xl font-semibold">Under the hood</h2>
      <div className="mt-6 space-y-5">
        {p.engineering.map((e, i) => (
          <div key={e.title} className="flex gap-5">
            <span className="font-serif text-2xl text-accent w-8 shrink-0">{i + 1}</span>
            <div>
              <h3 className="font-semibold">{e.title}</h3>
              <p className="mt-1 text-muted leading-relaxed">{e.text}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-3xl font-semibold">Built with</h2>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.stack.map((t) => (
          <span key={t} className="rounded-full bg-white border border-line px-3 py-1.5 text-sm">{t}</span>
        ))}
      </div>

      <h2 className="mt-16 font-serif text-3xl font-semibold">What I learned</h2>
      <ul className="mt-5 space-y-3">
        {p.learned.map((l) => (
          <li key={l} className="flex gap-3 leading-relaxed">
            <span className="text-accent">→</span>
            {l}
          </li>
        ))}
      </ul>

      <div className="mt-20 rounded-3xl bg-ink text-white p-10 text-center">
        <p className="font-serif text-3xl font-semibold">Want to see it in action?</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-6 py-3 font-medium text-ink hover:bg-accent-light transition">
              Open {p.name} ↗
            </a>
          )}
          <Link href="/#contact" className="rounded-full border border-white/40 px-6 py-3 font-medium hover:bg-white/10 transition">
            Contact me
          </Link>
        </div>
      </div>
    </main>
  );
}
