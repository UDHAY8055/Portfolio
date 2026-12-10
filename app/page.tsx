import Link from "next/link";
import { EDUCATION, EXPERIENCE, ME, PROJECTS, SKILLS } from "@/lib/data";
import SectionTitle from "@/components/SectionTitle";

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-sm text-muted">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse" /> {ME.openTo}
        </p>
        <h1 className="mt-6 font-serif text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.02]">
          Hi, I&apos;m {ME.short}.
          <br />
          <span className="text-accent">I automate the boring stuff.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted leading-relaxed">{ME.intro}</p>
        <p className="mt-3 text-sm text-muted">📍 {ME.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="#projects" className="rounded-full bg-accent px-6 py-3 font-medium text-white hover:bg-accent-dark transition">
            See my work
          </Link>
          <a href={`mailto:${ME.email}`} className="rounded-full border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-white transition">
            Get in touch
          </a>
          <a href={ME.github} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-3 font-medium underline underline-offset-4 hover:text-accent">
            GitHub ↗
          </a>
          <a href={ME.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full px-4 py-3 font-medium underline underline-offset-4 hover:text-accent">
            LinkedIn ↗
          </a>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="scroll-mt-20 border-t border-line">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <SectionTitle n="01" title="Projects" sub="Real products and automations, built end to end and running live." />
          <div className="grid gap-8">
            {PROJECTS.map((p) => (
              <article key={p.slug} className="group grid md:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-line bg-white">
                <Link href={`/projects/${p.slug}`} className="block bg-accent-light overflow-hidden">
                  {p.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image} alt={`${p.name} preview`} className="h-full w-full object-cover aspect-[1200/630] transition duration-500 group-hover:scale-[1.03]" />
                  ) : (
                    <div className="aspect-[1200/630] grid place-items-center font-serif text-4xl text-accent">{p.name}</div>
                  )}
                </Link>
                <div className="p-7 sm:p-9 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium">
                    <span className={`rounded-full px-2.5 py-1 ${p.status === "Live" ? "bg-accent-light text-accent" : "bg-line text-muted"}`}>
                      {p.status === "Live" ? "● Live" : p.status}
                    </span>
                    <span className="text-muted">{p.year}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-3xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{p.tagline}</p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {p.stats.slice(0, 4).map((s) => (
                      <div key={s.label}>
                        <p className="font-serif text-2xl font-semibold">{s.value}</p>
                        <p className="text-xs text-muted">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span key={t} className="rounded-full bg-paper border border-line px-2.5 py-1 text-xs">{t}</span>
                    ))}
                  </div>
                  <div className="mt-auto pt-7 flex flex-wrap gap-3">
                    <Link href={`/projects/${p.slug}`} className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white hover:bg-accent transition">
                      Read case study
                    </Link>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink px-5 py-2.5 text-sm font-medium hover:bg-ink hover:text-white transition">
                        Open live site ↗
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noopener noreferrer" className="px-2 py-2.5 text-sm font-medium underline underline-offset-4">
                        Code ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
            <div className="rounded-3xl border-2 border-dashed border-line p-8 text-center text-muted">
              More projects on the way: automation bots and workflow tools.
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-20 border-t border-line bg-white">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <SectionTitle n="02" title="Experience" sub="Training and evaluating AI models for some of the biggest AI teams, through these platforms." />
          <ol className="relative border-l border-line ml-2 space-y-10">
            {EXPERIENCE.map((e) => (
              <li key={e.org + e.when} className="pl-8 relative">
                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-accent ring-4 ring-white" />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <h3 className="text-lg font-semibold">
                    {e.role} <span className="text-muted font-normal">· {e.org}</span>
                  </h3>
                  <p className="text-sm text-muted shrink-0">{e.when}</p>
                </div>
                <ul className="mt-2 space-y-1 text-muted">
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-20 border-t border-line">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <SectionTitle n="03" title="Skills" />
          <div className="grid sm:grid-cols-2 gap-5">
            {SKILLS.map((g) => (
              <div key={g.group} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="font-semibold">{g.group}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-full bg-accent-light px-3 py-1.5 text-sm text-accent-dark">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="scroll-mt-20 border-t border-line bg-white">
        <div className="max-w-5xl mx-auto px-6 py-20">
          <SectionTitle n="04" title="Education" />
          <div className="grid sm:grid-cols-3 gap-5">
            {EDUCATION.map((e) => (
              <div key={e.title} className="rounded-3xl border border-line p-6">
                <p className="text-sm text-muted">{e.when}</p>
                <h3 className="mt-2 font-semibold leading-snug">{e.title}</h3>
                <p className="mt-1 text-muted">{e.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-line">
        <div className="max-w-5xl mx-auto px-6 py-24 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight">Let&apos;s build something.</h2>
          <p className="mt-4 text-muted max-w-xl mx-auto">{ME.openTo} The fastest way to reach me is email.</p>
          <a
            href={`mailto:${ME.email}`}
            className="mt-8 inline-block rounded-full bg-accent px-8 py-4 text-lg font-medium text-white hover:bg-accent-dark transition"
          >
            {ME.email}
          </a>
        </div>
      </section>
    </main>
  );
}
