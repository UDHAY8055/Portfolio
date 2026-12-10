export default function SectionTitle({ n, title, sub }: { n: string; title: string; sub?: string }) {
  return (
    <div className="mb-10">
      <p className="text-sm font-medium text-accent tracking-widest">{n}</p>
      <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold tracking-tight">{title}</h2>
      {sub && <p className="mt-2 text-muted max-w-2xl">{sub}</p>}
    </div>
  );
}
