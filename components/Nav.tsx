import Link from "next/link";
import { ME } from "@/lib/data";

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-paper/85 backdrop-blur border-b border-line">
      <nav className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl font-semibold tracking-tight">
          {ME.short}
          <span className="text-accent">.</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2 text-sm">
          <Link href="/#projects" className="rounded-full px-3 py-2 hover:bg-line/60">Projects</Link>
          <Link href="/#experience" className="hidden sm:block rounded-full px-3 py-2 hover:bg-line/60">Experience</Link>
          <Link href="/#skills" className="hidden sm:block rounded-full px-3 py-2 hover:bg-line/60">Skills</Link>
          <a href={`mailto:${ME.email}`} className="ml-1 rounded-full bg-ink px-4 py-2 font-medium text-white hover:bg-accent transition">
            Contact
          </a>
        </div>
      </nav>
    </header>
  );
}
