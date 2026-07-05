import Link from "next/link";
import { Code2, Mail, MapPin, GitBranch, FileText, Phone } from "lucide-react";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-blue-400/10 bg-[#020713] py-8">
      <div className="shell grid gap-8 md:grid-cols-[1.4fr_1fr_auto] md:items-center">
        <div>
          <div className="flex items-center gap-3 text-sm font-bold text-white"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-blue-400/20 bg-slate-800"><Code2 className="text-blue-300" /></span>{site.name} <span className="text-slate-600">/</span> {site.role}</div>
          <p className="mt-2 max-w-lg text-xs leading-6 text-slate-500">{site.description}，通过技术创新提升复杂系统的可维护性与开发效率。</p>
          <Link href="/about" className="mt-2 inline-block text-xs text-blue-400 hover:text-blue-300">了解更多关于我 →</Link>
        </div>
        <div className="space-y-3 text-sm text-slate-400">
          <a className="flex items-center gap-3 hover:text-white" href={`mailto:${site.email}`}><Mail className="h-4 w-4" />{site.email}</a>
          <a className="flex items-center gap-3 hover:text-white" href={`tel:${site.phone}`}><Phone className="h-4 w-4" />{site.phone}</a>
          <div className="flex items-center gap-3"><MapPin className="h-4 w-4" />{site.location}</div>
        </div>
        <div className="flex gap-3">
          <a href={site.github} target="_blank" rel="noreferrer" className="glass flex h-14 w-16 flex-col items-center justify-center rounded-xl text-[11px] text-slate-300 transition hover:border-blue-400/40 hover:text-white"><GitBranch className="mb-1 h-5 w-5" />GitHub</a>
          <Link href={site.resume} target="_blank" className="glass flex h-14 w-16 flex-col items-center justify-center rounded-xl text-[11px] text-slate-300 transition hover:border-blue-400/40 hover:text-white"><FileText className="mb-1 h-5 w-5" />简历下载</Link>
        </div>
      </div>
      <div className="shell mt-8 border-t border-white/5 pt-5 text-center text-xs text-slate-600">© {new Date().getFullYear()} 韦少强. All rights reserved.</div>
    </footer>
  );
}
