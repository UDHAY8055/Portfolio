import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ME } from "@/lib/data";
import { SITE_URL } from "@/lib/site";
import Nav from "@/components/Nav";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${ME.name} · ${ME.role}`, template: `%s · ${ME.name}` },
  description: ME.intro,
  openGraph: {
    type: "website",
    siteName: ME.name,
    title: `${ME.name} · ${ME.role}`,
    description: ME.intro,
    url: SITE_URL,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: `${ME.name} · ${ME.role}`, description: ME.intro },
};

export const viewport: Viewport = { themeColor: "#FAF9F6" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="font-sans antialiased min-h-screen flex flex-col">
        <Nav />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-line">
          <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col sm:flex-row gap-3 justify-between text-sm text-muted">
            <p>© 2026 {ME.name}</p>
            <div className="flex gap-5">
              <a href={`mailto:${ME.email}`} className="hover:text-ink">Email</a>
              <a href={ME.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">GitHub</a>
              <a href={ME.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">LinkedIn</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
