import type { Metadata } from "next";
import { Bot, Boxes, Clock3, Gauge, NotebookTabs } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading, Tags } from "@/components/ui";

export const metadata: Metadata = { title: "技术博客", description: "复杂系统、前端架构、工程化与 AI 辅助开发笔记。" };

const posts = [
  { title:"微前端架构落地实践：从单体前端到多项目协同", summary:"围绕主子应用边界、统一权限、通信机制和独立部署，复盘复杂平台的拆分过程。", category:"架构实践", time:"12 分钟", icon:Boxes },
  { title:"大型后台系统中的性能优化经验总结", summary:"从首屏资源、长列表、缓存策略和移动端渲染入手，讨论真实业务中的性能取舍。", category:"工程优化", time:"10 分钟", icon:Gauge },
  { title:"AI 工具如何提升前端开发效率", summary:"AI 作为编码、调试、文档整理和方案设计的辅助工具，如何真正进入日常工程流程。", category:"AI辅助开发", time:"8 分钟", icon:Bot },
];

export default function BlogPage() {
  return <>
    <PageHero eyebrow="Engineering notes" title="技术博客" subtitle="记录复杂系统、前端架构、工程化实践与 AI 辅助开发经验" text="持续沉淀大型前端系统建设、性能优化、工程效率、团队协作和 AI 辅助开发过程中的实践总结。" tags={["架构实践","工程优化","项目总结","AI辅助开发","可视化实践"]} visual={<div className="relative mx-auto flex aspect-video max-w-xl items-center justify-center overflow-hidden rounded-xl border border-blue-400/25 bg-[url('/assets/backgrounds/abstract-tech-section-bg.png')] bg-cover shadow-glow"><div className="absolute inset-0 bg-slate-950/30" /><NotebookTabs className="relative h-24 w-24 text-blue-200/90 [filter:drop-shadow(0_0_22px_rgba(59,130,246,.65))]" /></div>} />
    <section className="section"><div className="shell">
      <div className="mb-10 flex flex-wrap gap-2">{["全部","架构实践","工程优化","项目总结","AI辅助开发","可视化实践"].map((item,index)=><span key={item} className={index===0?"rounded-xl bg-blue-600 px-4 py-2 text-sm text-white":"rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-400"}>{item}</span>)}</div>
      <SectionHeading eyebrow="Featured notes" title="推荐文章" text="第一版先建立技术知识库结构，文章正文将在后续持续补充。" />
      <div className="grid gap-4 lg:grid-cols-3">{posts.map(({title,summary,category,time,icon:Icon})=><article key={title} className="glass glass-hover flex h-full flex-col rounded-xl p-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><Icon className="h-5 w-5" /></div><div className="mt-4"><Tags items={[category]} /></div><h2 className="mt-3 text-lg font-bold leading-7 text-white">{title}</h2><p className="mt-3 flex-1 text-[13px] leading-6 text-slate-400">{summary}</p><div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-500"><span className="flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" />{time}</span><span>内容整理中</span></div></article>)}</div>
      <div className="glass mt-10 rounded-2xl p-8 text-center"><NotebookTabs className="mx-auto h-10 w-10 text-blue-400" /><h3 className="mt-4 text-lg font-bold text-white">更多内容正在整理中</h3><p className="mt-2 text-sm text-slate-400">后续将持续更新复杂系统与工程化实践总结。</p></div>
    </div></section>
  </>;
}
