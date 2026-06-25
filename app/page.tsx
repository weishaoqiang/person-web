import type { Metadata } from "next";
import { ChartNoAxesCombined, Cog, Cpu, Layers3, RadioTower, Workflow } from "lucide-react";
import { CTA, FeatureCard, MetricCard, SectionHeading, SpriteIcon, Tags } from "@/components/ui";
import { PortalVisual } from "@/components/PortalVisual";
import { ProjectCard } from "@/components/ProjectCard";
import { coreMetrics } from "@/data/site";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "首页" };

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[600px] overflow-hidden border-b border-blue-400/10">
        <div className="absolute inset-0 bg-[url('/assets/backgrounds/futuristic-network-hero-bg.png')] bg-cover bg-center opacity-40" />
        <div className="shell relative z-10 grid min-h-[600px] items-center gap-8 py-12 lg:grid-cols-[.92fr_1.08fr]">
          <div className="min-w-0">
            <h1 className="text-[clamp(36px,4vw,54px)] font-black leading-tight tracking-tight text-white">高级前端工程师</h1>
            <h2 className="mt-1 whitespace-nowrap text-[clamp(20px,2.65vw,36px)] font-bold leading-tight tracking-tight text-white">复杂系统与工程效率优化</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">10年+前端开发经验，主导多类复杂系统建设与架构设计，擅长微前端、可视化、物联网与工程化体系落地。</p>
            <div className="mt-6"><Tags items={["微前端架构", "数字孪生可视化", "实时视频流", "IoT 设备管理", "工程化体系"]} /></div>
            <div className="mt-7 flex flex-wrap gap-3"><CTA href="/projects">查看项目案例</CTA><CTA href="/contact" secondary>联系我</CTA></div>
          </div>
          <PortalVisual />
        </div>
      </section>

      <section className="section"><div className="shell">
        <SectionHeading eyebrow="" title="我解决过什么问题" />
        <div className="grid gap-4 md:grid-cols-3">
          <FeatureCard icon={RadioTower} title="大规模设备管理平台" text="面向大规模设备接入与运维管理，实现设备全生命周期管理与实时监控。" items={["微前端", "视频流处理", "蓝牙通信", "IoT"]} />
          <FeatureCard icon={Layers3} title="数字孪生可视化系统" text="基于三维可视化的实时监测与分析系统，实现物理世界的数字化映射。" items={["Cesium", "Three.js", "实时渲染", "数据分析"]} tone="cyan" />
          <FeatureCard icon={ChartNoAxesCombined} title="金融级业务系统" text="面向银行等金融机构的可视化管理系统，兼顾数据密度、稳定与安全。" items={["ECharts", "地图可视化", "多维分析", "高可用"]} tone="violet" />
        </div>
      </div></section>

      <section className="section bg-[linear-gradient(180deg,rgba(3,11,26,.7),rgba(2,7,20,.45))]"><div className="shell">
        <SectionHeading eyebrow="" title="核心能力" />
        <div className="grid gap-4 lg:grid-cols-3">
          <FeatureCard icon={Workflow} title="架构设计能力" horizontalHeader items={["微前端架构设计与落地", "系统模块拆分与边界设计", "多业务系统整合与平台化", "权限与组织架构设计"]} art={<SpriteIcon sheet="3d" col={2} row={0} className="absolute bottom-1 right-1 h-32 w-32 opacity-40" />} />
          <FeatureCard icon={Cog} title="工程实践能力" horizontalHeader items={["工程化体系与规范建设", "CI/CD 自动化部署", "性能优化与质量保障", "多项目管理与组件沉淀"]} tone="cyan" art={<SpriteIcon sheet="3d" col={3} row={0} className="absolute bottom-1 right-1 h-32 w-32 opacity-35" />} />
          <FeatureCard icon={Cpu} title="可视化与物联网" horizontalHeader items={["Three.js / Cesium 3D", "ECharts 数据可视化", "实时视频流处理", "Web Bluetooth 硬件交互"]} tone="violet" art={<SpriteIcon sheet="3d" col={4} row={3} className="absolute bottom-1 right-1 h-32 w-32 opacity-35" />} />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 text-center">
          {coreMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}
        </div>
      </div></section>

      <section className="section"><div className="shell">
        <SectionHeading eyebrow="" title="精选项目" />
        <div className="grid gap-4 lg:grid-cols-3">{projects.map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
        <div className="mt-7 text-center"><CTA href="/projects" secondary>查看全部项目</CTA></div>
      </div></section>

      <section className="section pt-0"><div className="shell"><div className="glass relative overflow-hidden rounded-2xl p-7 sm:p-9">
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div><div className="eyebrow">Let&apos;s build</div><h2 className="mt-2 text-2xl font-bold text-white">需要一位能处理复杂前端系统的工程师？</h2><p className="mt-2 text-sm text-slate-400">欢迎交流前端架构、工程化实践、数据可视化或项目合作。</p></div>
          <CTA href="/contact">开始沟通</CTA>
        </div>
      </div></div></section>
    </>
  );
}
