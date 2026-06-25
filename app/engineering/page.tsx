import type { Metadata } from "next";
import { Bot, Box, CheckCircle2, Gauge, GitCommit, MonitorCheck, Rocket, ShieldCheck, TestTube2, Users, Workflow } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FeatureCard, MetricCard, SectionHeading } from "@/components/ui";

export const metadata: Metadata = { title: "工程实践", description: "CI/CD、性能优化、AI 辅助开发与团队协作实践。" };

function InfinityVisual() {
  return <div className="relative mx-auto flex aspect-video max-w-xl items-center justify-center overflow-hidden rounded-xl border border-blue-400/25 bg-[url('/assets/backgrounds/cool-digital-network-bg.png')] bg-cover shadow-glow"><div className="absolute inset-0 bg-slate-950/30" /><div className="relative text-[140px] font-black leading-none text-blue-500 [text-shadow:0_0_40px_rgba(37,99,235,.75)]">∞</div><div className="absolute bottom-4 rounded-lg border border-blue-400/20 bg-slate-950/85 px-4 py-2 text-[11px] text-cyan-200">Commit · Build · Test · Deploy · Monitor</div></div>;
}

export default function EngineeringPage() {
  const pipeline = [
    [GitCommit, "Commit", "代码提交"], [ShieldCheck, "Lint", "静态检查"], [TestTube2, "Test", "单元测试"], [Box, "Build", "构建打包"], [Rocket, "Deploy", "部署发布"], [MonitorCheck, "Monitor", "监控告警"],
  ] as const;
  return <>
    <PageHero eyebrow="Engineering excellence" title="工程实践" subtitle="通过工程化体系、自动化流程与 AI 辅助开发，提高复杂系统的交付效率与质量" text="覆盖代码规范、自动化构建、性能优化与 AI 辅助开发等关键环节，推动团队协作与持续交付落地。" tags={["工程化体系", "自动化流程", "性能与质量", "AI 辅助开发"]} visual={<InfinityVisual />} />
    <section className="section pb-8"><div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard value="3年+" label="CI/CD 自动化实践" icon={Workflow} />
      <MetricCard value="5年+" label="团队管理经验" icon={Users} />
      <MetricCard value="40%" label="移动端性能提升" icon={Gauge} />
      <MetricCard value="30%" label="设备运维效率提升" icon={Rocket} />
    </div></section>
    <section className="section"><div className="shell"><SectionHeading eyebrow="Core capabilities" title="核心工程能力" />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <FeatureCard icon={Bot} title="AI 辅助开发实践" items={["生成基础组件代码","辅助分析报错信息","梳理技术方案初稿","生成接口文档或注释"]} />
        <FeatureCard icon={Box} title="自动化构建与发布" items={["自动打包与发布","Tag 管理","多环境配置","Node.js 脚本"]} />
        <FeatureCard icon={Gauge} title="性能优化实践" items={["首屏资源优化","异步加载","长列表渲染","低延迟视频播放"]} tone="cyan" />
        <FeatureCard icon={Users} title="团队规范与协作" items={["Code Review","代码规范","技术分享","新人带教","跨部门沟通"]} tone="violet" />
      </div>
    </div></section>
    <section className="section bg-slate-950/30"><div className="shell"><SectionHeading eyebrow="Delivery pipeline" title="工程化交付流水线" />
      <div className="glass rounded-xl p-6 lg:p-7">
        <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-6">{pipeline.map(([Icon,en,cn], index) => <div className="relative rounded-2xl border border-blue-400/20 bg-slate-950/65 p-4 text-center" key={en}><Icon className="mx-auto h-6 w-6 text-blue-300" /><strong className="mt-3 block text-sm text-white">{en}</strong><span className="text-xs text-slate-500">{cn}</span>{index<5&&<span className="absolute -right-3 top-1/2 z-10 hidden text-blue-500 lg:block">→</span>}</div>)}</div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[.75fr_1fr_1.1fr]">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/5 p-6"><CheckCircle2 className="h-12 w-12 text-emerald-400" /><strong className="mt-4 block text-white">构建成功</strong><p className="mt-2 text-xs text-slate-400">耗时 2m 48s · v2026.06</p></div>
          <div className="rounded-2xl border border-blue-400/15 bg-slate-950/70 p-5"><div className="text-xs text-slate-500">质量门禁</div>{["代码检查","单元测试 128/128","构建产物 32.4 MB","安全扫描 0 High"].map(x=><div key={x} className="mt-3 flex justify-between text-xs text-slate-300"><span>{x}</span><span className="text-emerald-400">通过</span></div>)}</div>
          <pre className="overflow-x-auto rounded-2xl border border-blue-400/15 bg-[#030712] p-5 text-xs leading-6 text-blue-200"><code>{`const fetchData = async (params) => {\n  try {\n    return await api.get('/data', { params })\n  } catch (error) {\n    logger.error(error)\n  }\n}`}</code></pre>
        </div>
      </div>
    </div></section>
    <section className="section"><div className="shell"><SectionHeading eyebrow="Principles" title="我的工程实践理念" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {[
        [Workflow,"工程化降低复杂度","通过标准化、模块化与工程化手段提升可维护性。"],
        [Rocket,"自动化解决重复劳动","把重复、稳定的工作交给自动流程。"],
        [Gauge,"性能服务真实业务","从用户体验和资源效率出发优化。"],
        [Bot,"AI 工具服务效率","用于编码、调试、文档与方案辅助。"],
        [Users,"规范提升稳定性","通过评审、分享和流程保障交付。"],
      ].map(([icon,title,text])=><FeatureCard key={title as string} icon={icon as typeof Workflow} title={title as string} text={text as string} />)}
    </div></div></section>
  </>;
}
