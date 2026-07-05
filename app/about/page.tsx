import type { Metadata } from "next";
import { Boxes, ChartNoAxesCombined, Code2, Gauge, GitBranch, Layers3, ShieldCheck, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTA, FeatureCard, MetricCard, SectionHeading } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "关于我", description: "韦少强，高级前端工程师，专注复杂系统与工程化落地。" };

const experiences = [
  ["2023 - 2025","北京信路威科技有限公司","前端团队主程 / 负责人","主导蜂巢管控平台、全息隧道数字孪生系统等项目，涉及微前端、实时视频、IoT、3D 可视化与自动化脚本。"],
  ["2021 - 2023","广州佳都科技有限公司","前端组负责人 / 开发主力","参与银行智慧网点系统，负责地图可视化、数据大屏、权限配置、Code Review 与技术攻关。"],
  ["2020 - 2021","广州黑格科技有限公司","前端主程 / 小组带头人","主导齿科数字化前处理系统前端架构，负责 Three.js、国际化、多项目部署与性能优化。"],
  ["2016 - 2020","万科物业 / 万物云","主程开发","负责长租公寓、公众号、小程序、官网重构与后台系统，积累流程、看板和移动端经验。"],
];

export default function AboutPage() {
  return <>
    <PageHero eyebrow="About me" title="关于我" subtitle="专注复杂系统前端架构与工程化落地的高级前端工程师" text="长期参与和主导企业级复杂系统建设，关注系统可维护性、工程效率、性能优化与团队协作。我更关注如何把复杂业务拆解成稳定、可扩展、可持续迭代的前端系统。" tags={["复杂系统", "架构设计", "工程化", "可视化", "团队协作"]} visual={<div className="relative overflow-hidden rounded-xl border border-blue-400/15 bg-[url('/assets/backgrounds/abstract-tech-section-bg.png')] bg-cover p-4"><div className="absolute inset-0 bg-[#020817]/55" /><div className="relative grid grid-cols-2 gap-3"><MetricCard value="10+" label="年开发经验" icon={Code2}/><MetricCard value="5+" label="年负责人经验" icon={Users}/><MetricCard value="1000+" label="设备管理经验" icon={Boxes}/><MetricCard value="30%+" label="效率提升" icon={Gauge}/></div></div>} />
    <section className="section"><div className="shell"><SectionHeading eyebrow="What I solve" title="我擅长解决的问题" /><div className="grid gap-4 lg:grid-cols-3">
      <FeatureCard icon={Boxes} title="复杂系统建设" text="从业务复杂度出发，处理多模块、多角色、多终端与多数据源问题。" items={["设备管理平台","金融业务系统","后台管理系统","数字孪生系统"]} />
      <FeatureCard icon={GitBranch} title="前端架构与工程化" text="推动系统从能跑走向可维护、可扩展、可交付。" items={["微前端架构","多项目整合","CI/CD 自动化","工程体系建设"]} tone="cyan" />
      <FeatureCard icon={ChartNoAxesCombined} title="可视化与交互系统" text="具备数据大屏、地图、3D 模型交互和数字孪生经验。" items={["ECharts","Three.js","Cesium.js","LeafletJS"]} tone="violet" />
    </div></div></section>
    <section className="section bg-slate-950/30"><div className="shell"><SectionHeading eyebrow="Experience" title="职业经历" />
      <div className="relative grid gap-5 lg:grid-cols-4 before:absolute before:left-3 before:right-3 before:top-3 before:hidden before:h-px before:bg-blue-500/50 lg:before:block">
        {experiences.map(([time,company,role,text])=><article key={time} className="relative pt-2 lg:pt-10"><span className="absolute left-2 top-0 z-10 hidden h-6 w-6 rounded-full border-4 border-slate-950 bg-blue-500 shadow-[0_0_18px_#3b82f6] lg:block" /><div className="glass h-full rounded-2xl p-5"><span className="text-xs text-slate-500">{time}</span><h3 className="mt-2 font-bold text-blue-300">{company}</h3><div className="mt-2 text-sm font-semibold text-white">{role}</div><p className="mt-3 text-xs leading-6 text-slate-400">{text}</p></div></article>)}
      </div>
    </div></section>
    <section className="section"><div className="shell"><SectionHeading eyebrow="Principles" title="我的工程理念" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <FeatureCard icon={Layers3} title="业务先行" text="技术方案必须服务业务复杂度，不为了架构而架构。" />
      <FeatureCard icon={GitBranch} title="边界清晰" text="通过模块拆分、职责隔离降低维护成本。" />
      <FeatureCard icon={Gauge} title="工程效率" text="用自动化、组件沉淀与 AI 工具减少重复劳动。" />
      <FeatureCard icon={ShieldCheck} title="稳定交付" text="关注性能、可维护性、协作效率与交付质量。" />
    </div>
    <div className="glass mt-9 flex flex-col items-start justify-between gap-6 rounded-xl p-7 lg:flex-row lg:items-center"><div><h2 className="text-xl font-bold text-white">正在寻找能处理复杂前端系统的工程师？</h2><p className="mt-2 text-sm text-slate-400">欢迎进一步了解项目经验与合作方式。</p></div><div className="flex flex-wrap gap-3"><CTA href="/contact">联系我</CTA><CTA href="/projects" secondary>查看项目</CTA><CTA href={site.resume} secondary>查看简历</CTA></div></div>
    </div></section>
  </>;
}
