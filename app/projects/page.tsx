import type { Metadata } from "next";
import { Boxes } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/ui";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "项目案例", description: "复杂系统、数字孪生与金融可视化项目案例。" };

export default function ProjectsPage() {
  return <>
    <PageHero eyebrow="Case studies" title="项目案例" subtitle="不是项目列表，而是复杂问题如何被拆解与解决" text="从业务背景出发，展示架构决策、技术实现和实际成果。每个项目都对应一类真实的复杂系统挑战。" tags={["业务背景", "技术挑战", "架构设计", "工程实现", "成果价值"]} visual={<div className="relative mx-auto flex aspect-video max-w-xl items-center justify-center overflow-hidden rounded-xl border border-blue-400/25 bg-[url('/assets/backgrounds/dashboard-panel-bg.png')] bg-cover shadow-glow"><div className="absolute inset-0 bg-slate-950/20" /><Boxes className="relative h-20 w-20 text-blue-200 [filter:drop-shadow(0_0_22px_rgba(59,130,246,.7))]" /></div>} />
    <section className="section"><div className="shell"><SectionHeading eyebrow="Featured projects" title="三个核心案例" text="覆盖设备管理、实时视频、数字孪生、金融可视化与移动端性能优化。" /><div className="grid gap-4 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div></div></section>
  </>;
}
