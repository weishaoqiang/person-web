"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Code2, CircleDot } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/data/site";
import { clsx } from "clsx";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-blue-400/10 bg-[#020817]/90 backdrop-blur-2xl">
      <div className="shell flex h-[68px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3 text-[17px] font-bold tracking-wide text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-400/40 bg-blue-500/10 text-blue-300 shadow-[0_0_18px_rgba(37,99,235,.22)]"><Code2 className="h-[18px] w-[18px]" /></span>
          韦少强
        </Link>
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return <Link key={item.href} href={item.href} className={clsx("relative py-6 text-[13px] transition hover:text-white", active ? "text-white after:absolute after:inset-x-0 after:-bottom-[1px] after:h-0.5 after:bg-blue-500 after:shadow-[0_0_10px_#3b82f6]" : "text-slate-400")}>{item.label}</Link>;
          })}
        </nav>
        <div className="hidden items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-[10px] text-slate-500 lg:flex"><CircleDot className="h-3 w-3 text-blue-400" /> DARK</div>
        <button className="rounded-lg border border-slate-700 p-2 text-slate-300 lg:hidden" onClick={() => setOpen(!open)} aria-label="切换导航">{open ? <X /> : <Menu />}</button>
      </div>
      {open && <nav className="shell grid gap-1 border-t border-white/5 py-3 lg:hidden">{navigation.map((item) => <Link onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-slate-300 hover:bg-blue-500/10 hover:text-white" key={item.href} href={item.href}>{item.label}</Link>)}</nav>}
    </header>
  );
}
