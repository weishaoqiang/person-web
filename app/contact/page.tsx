import type { Metadata } from "next";
import { BriefcaseBusiness, Download, GitBranch, Handshake, Mail, MapPin, Network, Phone, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTA, FeatureCard, SectionHeading } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "联系我", description: "联系韦少强，交流高级前端、架构设计与项目合作。" };

export default function ContactPage() {
  return <>
    <PageHero eyebrow="Contact" title="联系我" subtitle="欢迎交流前端架构、复杂系统建设、工程化实践或项目合作" text="如果你正在寻找高级前端工程师，或需要复杂后台系统、数据可视化、设备管理、数字孪生相关前端开发支持，可以通过以下方式联系我。" visual={<div className="relative mx-auto aspect-video max-w-xl overflow-hidden rounded-xl border border-blue-400/25 bg-[url('/assets/backgrounds/abstract-tech-section-bg.png')] bg-cover shadow-glow"><div className="absolute inset-0 bg-slate-950/35" /><Network className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 text-blue-300/80 [filter:drop-shadow(0_0_24px_rgba(59,130,246,.7))]" /></div>} />
    <section className="section"><div className="shell"><SectionHeading eyebrow="Get in touch" title="联系方式" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <article className="glass glass-hover rounded-2xl p-6"><Mail className="h-8 w-8 text-blue-300" /><h3 className="mt-4 font-bold text-white">邮箱</h3><p className="mt-2 text-sm text-slate-300">{site.email}</p><p className="mt-3 text-xs leading-6 text-slate-500">适合工作机会、项目合作、技术交流和简历沟通。</p><a className="mt-5 inline-block text-sm font-semibold text-blue-400" href={`mailto:${site.email}`}>发送邮件 →</a></article>
      <article className="glass glass-hover rounded-2xl p-6"><Phone className="h-8 w-8 text-cyan-300" /><h3 className="mt-4 font-bold text-white">电话</h3><p className="mt-2 text-sm text-slate-300">{site.phone}</p><p className="mt-3 text-xs leading-6 text-slate-500">适合直接沟通工作机会与项目合作。</p><a className="mt-5 inline-block text-sm font-semibold text-cyan-400" href={`tel:${site.phone}`}>拨打电话 →</a></article>
      <article className="glass glass-hover rounded-2xl p-6"><GitBranch className="h-8 w-8 text-slate-300" /><h3 className="mt-4 font-bold text-white">GitHub</h3><p className="mt-3 text-sm text-slate-500">查看公开代码与项目动态。</p><a className="mt-5 inline-block text-sm font-semibold text-blue-400" href={site.github} target="_blank" rel="noreferrer">访问主页 →</a></article>
      <article className="glass glass-hover rounded-2xl p-6"><Download className="h-8 w-8 text-blue-300" /><h3 className="mt-4 font-bold text-white">简历下载</h3><p className="mt-3 text-sm text-slate-500">查看高级前端工程师 PDF 简历。</p><a className="mt-5 inline-block text-sm font-semibold text-blue-400" href={site.resume} target="_blank" rel="noreferrer">查看简历 →</a></article>
      <article className="glass glass-hover rounded-2xl p-6"><MapPin className="h-8 w-8 text-violet-300" /><h3 className="mt-4 font-bold text-white">工作方式</h3><p className="mt-2 text-sm text-slate-300">远程 / {site.location}</p><p className="mt-3 text-xs leading-6 text-slate-500">可沟通长期、远程或合作型项目。</p></article>
    </div></div></section>
    <section className="section bg-slate-950/30"><div className="shell"><SectionHeading eyebrow="Opportunities" title="适合联系我的方向" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <FeatureCard icon={BriefcaseBusiness} title="高级前端 / 架构方向" text="中大型后台系统、平台型产品与技术负责人岗位。" />
      <FeatureCard icon={Network} title="复杂系统前端开发" text="设备管理、数据大屏、地图、3D 与数字孪生系统。" />
      <FeatureCard icon={Users} title="工程化与团队协作" text="CI/CD、规范、组件沉淀、性能与团队效能提升。" tone="cyan" />
      <FeatureCard icon={Handshake} title="项目合作" text="管理系统、可视化、官网重构、小程序和工程改造。" tone="violet" />
    </div></div></section>
    <section className="section"><div className="shell"><div className="glass flex flex-col items-start justify-between gap-6 rounded-xl p-7 lg:flex-row lg:items-center"><div><h2 className="text-xl font-bold text-white">希望进一步沟通合作方式？</h2><p className="mt-2 text-sm text-slate-400">欢迎通过邮件或电话直接联系。</p></div><div className="flex flex-wrap gap-3"><CTA href={`mailto:${site.email}`}>发送邮件</CTA><CTA href="/projects" secondary>查看项目案例</CTA><CTA href={site.resume} secondary>查看简历</CTA></div></div></div></section>
  </>;
}
