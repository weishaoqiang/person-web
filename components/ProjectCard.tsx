import Link from "next/link";
import { ArrowUpRight, Boxes, Building2, Route } from "lucide-react";
import type { Project } from "@/data/projects";
import { Tags } from "@/components/ui";

const icons = { "hive-control-platform": Boxes, "tunnel-digital-twin": Route, "smart-bank-branch": Building2 };
const covers = {
  "hive-control-platform": "/assets/backgrounds/dashboard-panel-bg.png",
  "tunnel-digital-twin": "/assets/backgrounds/cool-digital-network-bg.png",
  "smart-bank-branch": "/assets/backgrounds/digital-interface-bg.png",
};

export function ProjectCard({ project }: { project: Project }) {
  const Icon = icons[project.slug as keyof typeof icons] ?? Boxes;
  return (
    <article className="glass glass-hover group overflow-hidden rounded-xl">
      <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-blue-400/10 bg-cover bg-center" style={{ backgroundImage: `url(${covers[project.slug as keyof typeof covers]})` }}>
        <div className="absolute inset-0 bg-[#020817]/45 transition duration-500 group-hover:bg-[#020817]/28" />
        <div className="grid-mask absolute inset-0 opacity-25" />
        <div className="relative flex h-20 w-20 rotate-45 items-center justify-center rounded-2xl border border-blue-300/50 bg-[#06142b]/75 shadow-[0_0_45px_rgba(37,99,235,.45)] backdrop-blur"><Icon className="-rotate-45 h-9 w-9 text-blue-200" /></div>
      </div>
      <div className="relative z-10 p-5">
        <h3 className="text-lg font-bold text-white">{project.title}</h3>
        <p className="mt-2 min-h-12 text-[13px] leading-6 text-slate-400">{project.subtitle}</p>
        <div className="mt-4"><Tags items={project.tags.slice(0, 4)} /></div>
        <Link className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-blue-400 group-hover:text-blue-300" href={`/projects/${project.slug}`}>查看详情 <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </article>
  );
}
