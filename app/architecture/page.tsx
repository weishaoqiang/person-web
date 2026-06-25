import type { Metadata } from "next";
import { Boxes, GitBranch, KeyRound, Layers3, Rocket, ShieldCheck, Split, Workflow, Wrench } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PortalVisual } from "@/components/PortalVisual";
import { FeatureCard, MetricCard, SectionHeading } from "@/components/ui";
import { ArchitecturePageContent } from "@/components/ArchitecturePageContent";

export const metadata: Metadata = { title: "架构设计", description: "微前端、系统分层、权限治理与多项目部署实践。" };

const layers = [
  ["UI 展示层", "页面视图、组件、可视化大屏、交互与布局"],
  ["业务模块层", "业务子应用、路由、状态管理与业务逻辑"],
  ["数据访问层", "API 封装、请求、缓存、转换与适配"],
  ["基础能力层", "统一认证、权限、通信总线、监控与工具库"],
];

function LegacyArchitecturePage() {
  return <>
    <PageHero eyebrow="System architecture" title="架构设计" subtitle="围绕复杂业务系统，构建可拆分、可扩展、可独立部署的前端架构体系" text="基于微前端与统一治理思想，实现统一登录、统一权限、动态菜单、消息通信与独立部署，支撑大型平台长期稳定、高效演进。" tags={["微前端架构", "统一登录 SSO", "RBAC 权限", "独立部署", "事件驱动"]} visual={<PortalVisual />} />
    <section className="section pb-8"><div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <MetricCard value="10年+" label="系统建设经验" note="复杂业务前端实践" icon={Boxes} />
      <MetricCard value="5年+" label="技术负责人经验" note="团队与项目协同" icon={Workflow} />
      <MetricCard value="1000+" label="设备接入经验" note="统一平台化管理" icon={Layers3} />
      <MetricCard value="30%" label="运维效率提升" note="架构与流程改进" icon={Rocket} />
    </div></section>
    <section className="section"><div className="shell"><SectionHeading eyebrow="01 / Micro frontend" title="微前端架构设计" text="主应用统一治理，业务子应用保持独立，公共能力沉淀为可复用基础层。" />
      <div className="glass grid gap-7 rounded-xl p-6 lg:grid-cols-[1.2fr_.8fr] lg:p-7">
        <div className="relative rounded-2xl border border-blue-400/15 bg-slate-950/70 p-7"><div className="grid-mask absolute inset-0 opacity-30" /><div className="relative">
          <div className="mx-auto max-w-xs rounded-2xl border border-blue-400/40 bg-blue-500/15 p-5 text-center shadow-glow"><Boxes className="mx-auto text-blue-300" /><strong className="mt-2 block text-white">主应用 Portal</strong></div>
          <div className="mx-auto h-10 w-px bg-blue-500" />
          <div className="grid gap-3 sm:grid-cols-5">{["设备中心","视频中心","配置中心","用户中心","数据看板"].map(item => <div className="rounded-xl border border-blue-400/20 bg-slate-900 p-3 text-center text-xs text-slate-200" key={item}>{item}</div>)}</div>
          <div className="mt-5 rounded-xl border border-dashed border-cyan-400/25 bg-cyan-500/5 p-4 text-center text-sm text-cyan-200">公共基础层：UI 组件库 / 工具库 / 通信库 / 权限工具</div>
        </div></div>
        <div className="grid gap-4">
          <FeatureCard icon={ShieldCheck} title="主应用负责" items={["统一登录", "菜单路由", "权限控制", "公共布局"]} />
          <FeatureCard icon={Split} title="子应用负责" items={["独立开发", "独立构建", "独立部署", "按业务演进"]} tone="cyan" />
        </div>
      </div>
    </div></section>
    <section className="section bg-slate-950/30"><div className="shell"><SectionHeading eyebrow="02 / Layered system" title="系统分层设计" />
      <div className="grid gap-3">{layers.map(([title,text], index) => <div key={title} className="glass glass-hover grid items-center gap-4 rounded-2xl p-5 md:grid-cols-[80px_220px_1fr]"><span className="metric-value text-2xl font-black">0{index+1}</span><strong className="text-lg text-white">{title}</strong><span className="text-sm leading-7 text-slate-400">{text}</span></div>)}</div>
    </div></section>
    <section className="section"><div className="shell grid gap-8 lg:grid-cols-2">
      <div><SectionHeading eyebrow="03 / RBAC" title="统一权限与菜单体系" /><div className="glass rounded-xl p-6">
        <div className="grid gap-4 sm:grid-cols-3">{[["角色",["管理员","运营","运维","访客"]],["权限",["页面权限","操作权限","数据权限","资源权限"]],["菜单",["设备管理","视频中心","数据看板","系统设置"]]].map(([title,items]) => <div key={title as string} className="rounded-2xl border border-blue-400/20 bg-slate-950/60 p-5"><KeyRound className="mb-3 text-blue-300" /><strong className="text-white">{title as string}</strong><div className="mt-4 space-y-2">{(items as string[]).map(x => <div className="text-xs text-slate-400" key={x}>— {x}</div>)}</div></div>)}</div>
        <p className="mt-5 text-sm leading-7 text-slate-400">基于 RBAC 模型，实现细粒度权限控制与动态菜单生成，保障系统安全可控。</p>
      </div></div>
      <div><SectionHeading eyebrow="04 / Delivery" title="多项目部署与版本管理" /><div className="glass rounded-xl p-6">
        <div className="flex flex-col gap-3">{["代码提交","自动打包","版本 Tag","多项目一键构建","发布部署"].map((item,index) => <div className="flex items-center gap-4" key={item}><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/15 text-sm text-blue-300">{index+1}</span><div className="flex-1 rounded-xl border border-blue-400/15 bg-slate-950/60 px-4 py-3 text-sm text-white">{item}</div>{index<4&&<span className="text-blue-500">↓</span>}</div>)}</div>
      </div></div>
    </div></section>
    <section className="section pt-0"><div className="shell"><SectionHeading eyebrow="Principles" title="我的架构设计原则" /><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      <FeatureCard icon={Workflow} title="业务先行" text="围绕业务目标设计架构，避免为技术而技术。" />
      <FeatureCard icon={GitBranch} title="边界清晰" text="职责清晰、契约明确，降低长期耦合。" />
      <FeatureCard icon={ShieldCheck} title="稳定可控" text="统一流程与规范，保障系统稳定安全。" />
      <FeatureCard icon={Rocket} title="持续演进" text="支持平滑迭代与能力扩展。" />
      <FeatureCard icon={Wrench} title="工程落地" text="确保方案可落地、可复制。" />
    </div></div></section>
  </>;
}

export default ArchitecturePageContent;
