"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";
import { ChevronDown, Menu, X, Phone } from "./icons";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // dunkel = transparent über Hero; hell = solide beim Scrollen / im Mobile-Menü
  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid ? "border-b border-line bg-white/95 shadow-[0_4px_30px_-12px_rgba(10,19,34,0.15)] backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center" aria-label="MWN Startseite">
          <Image
            src={solid ? "/images/img/logo.jpg" : "/images/img/logo-white.png"}
            alt="MWN Maschinenfabrik"
            width={132}
            height={48}
            priority
            className="h-9 w-auto"
          />
        </Link>

        {/* Desktop-Navigation */}
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => {
            const active = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    solid
                      ? active ? "text-brand" : "text-ink/80 hover:text-brand"
                      : active ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  {item.label}
                  {item.children && <ChevronDown width={15} height={15} className="opacity-60" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full w-72 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-card">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="block rounded-xl px-4 py-3 transition-colors hover:bg-mist"
                        >
                          <div className="text-sm font-semibold text-ink">{c.label}</div>
                          {c.desc && <div className="mt-0.5 text-xs text-muted">{c.desc}</div>}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:+49723375 0"
            className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
              solid ? "text-ink/70 hover:text-brand" : "text-white/80 hover:text-white"
            }`}
          >
            <Phone width={16} height={16} /> 07233 / 75-0
          </a>
          <Link href="/kontakt" className="btn-primary">
            Kontakt
          </Link>
        </div>

        <button
          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
            solid ? "border-line text-ink" : "border-white/30 text-white"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menü"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile-Menü */}
      {open && (
        <div className="border-t border-line bg-white lg:hidden">
          <div className="container-x space-y-1 py-4">
            {nav.map((item) => (
              <div key={item.href}>
                <div className="flex items-center justify-between">
                  <Link href={item.href} className="flex-1 py-3 text-[15px] font-semibold text-ink">
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      onClick={() => setOpenGroup((g) => (g === item.href ? null : item.href))}
                      className="p-2 text-muted"
                      aria-label="Untermenü"
                    >
                      <ChevronDown className={`transition-transform ${openGroup === item.href ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </div>
                {item.children && openGroup === item.href && (
                  <div className="ml-3 border-l border-line pl-4">
                    {item.children.map((c) => (
                      <Link key={c.href} href={c.href} className="block py-2 text-sm text-ink/70">
                        {c.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link href="/kontakt" className="btn-primary mt-3 w-full">
              Kontakt aufnehmen
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
