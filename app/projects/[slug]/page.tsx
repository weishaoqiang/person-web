import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Boxes, CheckCircle2, CircleDot, Layers3, Wrench } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeatureCard, MetricCard, SectionHeading } from "@/components/ui";
import { ProjectCard } from "@/components/ProjectCard";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const project = getProject((await params).slug);
  return { title: project?.title ?? "项目详情", description: project?.subtitle };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug);
  const cover = project.slug === "hive-control-platform"
    ? "/assets/backgrounds/dashboard-panel-bg.png"
    : project.slug === "tunnel-digital-twin"
      ? "/assets/backgrounds/cool-digital-network-bg.png"
      : "/assets/backgrounds/digital-interface-bg.png";
  return <>
    <div className="shell pt-6"><Link href="/projects" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-white"><ArrowLeft className="h-3.5 w-3.5" />返回项目案例</Link></div>
    <PageHero eyebrow="Project case study" title={project.title} subtitle={project.subtitle} text={project.summary} tags={project.tags} visual={<div className="relative mx-auto aspect-[16/9] max-w-xl overflow-hidden rounded-xl border border-blue-400/30 bg-cover bg-center shadow-[0_0_45px_rgba(37,99,235,.2)]" style={{ backgroundImage: `url(${cover})` }}><div className="absolute inset-0 bg-slate-950/20" /><div className="grid-mask absolute inset-0 opacity-30" /><div className="absolute inset-0 flex items-center justify-center"><div className="flex h-24 w-24 rotate-45 items-center justify-center rounded-2xl border border-blue-200/60 bg-[#071733]/70 shadow-[0_0_60px_rgba(37,99,235,.6)] backdrop-blur-sm"><Boxes className="-rotate-45 h-11 w-11 text-blue-100" /></div></div></div>} />
    <section className="section pb-6 pt-8"><div className="shell grid gap-3 md:grid-cols-2 lg:grid-cols-4">{project.metrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</div></section>
    <section className="section"><div className="shell">
      <div className="glass grid overflow-hidden rounded-xl lg:grid-cols-[1.2fr_.8fr]"><div className="relative z-10 p-7"><SectionHeading eyebrow="Background" title="项目背景" /><p className="max-w-4xl text-sm leading-8 text-slate-300">{project.background}</p></div><div className="relative min-h-52 bg-cover bg-center" style={{ backgroundImage: `url(${cover})` }}><div className="absolute inset-0 bg-gradient-to-r from-[#071326] via-[#071326]/50 to-transparent" /></div></div>
      <div className="mt-10"><SectionHeading eyebrow="Challenges" title="技术挑战" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">{project.challenges.map((item) => <FeatureCard key={item} icon={CircleDot} title={item} text="在业务规模、稳定性与长期维护成本之间寻找可落地的平衡。" />)}</div></div>
    </div></section>
    <section className="section bg-[#020817]/35"><div className="shell">
      <SectionHeading eyebrow="Architecture" title="架构设计" text="将复杂业务按职责拆分，通过统一基础能力串联数据、权限与部署流程。" />
      <div className="glass relative overflow-hidden rounded-xl p-6"><div className="grid-mask absolute inset-0 opacity-40" /><div className="relative grid items-stretch gap-3 md:grid-cols-2 lg:grid-cols-5">{project.architecture.map((item, index) => <div key={item.title} className="relative rounded-xl border border-blue-400/25 bg-slate-950/85 p-4 text-center shadow-glow"><div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300"><Layers3 className="h-5 w-5" /></div><h3 className="text-sm font-bold text-white">{item.title}</h3><p className="mt-2 text-[11px] leading-5 text-slate-400">{item.text}</p>{index < project.architecture.length - 1 && <span className="absolute -right-3 top-1/2 z-10 hidden text-blue-400 lg:inline">→</span>}</div>)}</div><div className="relative mt-4 rounded-lg border border-dashed border-blue-400/20 bg-blue-500/5 px-4 py-3 text-center text-xs text-blue-200">统一认证 · 权限治理 · 消息通信 · 自动化部署 · 日志监控</div></div>
    </div></section>
    <section className="section"><div className="shell"><SectionHeading eyebrow="Implementation" title="技术实现" /><div className="grid gap-4 lg:grid-cols-3">{project.implementations.map((item) => <FeatureCard key={item.title} icon={Wrench} title={item.title} items={item.items} />)}</div></div></section>
    <section className="section pt-0"><div className="shell"><div className="glass grid gap-8 rounded-xl p-7 lg:grid-cols-[1fr_.8fr]">
      <div><SectionHeading eyebrow="Results" title="成果与价值" /> <ul className="space-y-4">{project.results.map((item) => <li className="flex gap-3 text-slate-300" key={item}><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />{item}</li>)}</ul></div>
      <div className="panel-noise flex min-h-52 items-end gap-3 rounded-xl border border-blue-400/15 bg-slate-950/70 p-6">{[22,30,38,52,57,68,82,96].map((height, i) => <div key={i} className="flex-1 rounded-t border border-blue-300/30 bg-gradient-to-t from-blue-800 to-cyan-300 shadow-[0_0_16px_rgba(59,130,246,.28)]" style={{ height: `${height}%` }} />)}</div>
    </div></div></section>
    <section className="section border-t border-white/5"><div className="shell"><SectionHeading eyebrow="More work" title="相关项目" /><div className="grid gap-5 md:grid-cols-2">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div></div></section>
  </>;
}
