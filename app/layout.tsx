import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { Compass, Heart, GitCompare, LayoutDashboard } from "lucide-react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "CampusCompass — Find & Compare Top Colleges",
  description:
    "Discover, filter, compare and save India's top engineering colleges by NIRF rank, rating, fees and placement rate.",
};

const navLinks = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/saved", label: "Saved", icon: Heart },
  { href: "/compare", label: "Compare", icon: GitCompare },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        {/* ── Navigation ── */}
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-slate-900 hover:text-indigo-600 transition-colors"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
                <Compass className="h-5 w-5" />
              </span>
              <span className="hidden sm:inline">CampusCompass</span>
            </Link>

            {/* Nav Links */}
            <nav className="flex items-center gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </header>

        {/* ── Page Content ── */}
        <div className="flex flex-1 flex-col">{children}</div>

        {/* ── Footer ── */}
        <footer className="border-t border-slate-200 bg-white py-5">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
            <span>&copy; {new Date().getFullYear()} CampusCompass. All rights reserved.</span>
            <span className="flex items-center gap-1">
              Data sourced from NIRF rankings
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
