import {
  Boxes,
  CheckCircle2,
  Code2,
  Component,
  Database,
  Gauge,
  GitBranch,
  KeyRound,
  Layers3,
  LockKeyhole,
  Menu,
  Rocket,
  Route,
  ShieldCheck,
  Tags,
  Target,
  Users,
  Workflow,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SpriteIcon } from "@/components/ui";

const heroTags = ["微前端架构", "统一登录 SSO", "RBAC 权限体系", "独立部署", "事件驱动"];

const metrics: Array<{ value: string; title: string; note: string; sprite: [number, number] }> = [
  { value: "10年+", title: "前端开发与", note: "系统建设经验", sprite: [2, 0] },
  { value: "5年+", title: "技术负责人 /", note: "小组带队经验", sprite: [3, 2] },
  { value: "1000+", title: "设备接入与", note: "统一管理经验", sprite: [1, 0] },
  { value: "30%", title: "平台运维", note: "效率提升", sprite: [4, 3] },
];

const layers: Array<{ title: string; text: string; icon: LucideIcon }> = [
  { title: "UI展示层", text: "页面视图、组件、可视化大屏、交互与布局", icon: Component },
  { title: "业务模块层", text: "各业务子应用模块、路由、状态管理、业务逻辑", icon: Boxes },
  { title: "数据访问层", text: "API 封装、数据请求、缓存、数据转换与适配", icon: Database },
  { title: "基础能力层", text: "统一认证、权限体系、通信总线、日志监控、配置中心、工具库", icon: ShieldCheck },
];

const principles: Array<{ title: string; text: string; icon: LucideIcon }> = [
  { title: "业务先行", text: "围绕业务目标设计架构，避免为技术而技术", icon: Target },
  { title: "边界清晰", text: "模块职责清晰，接口契约明确，降低耦合度", icon: Layers3 },
  { title: "稳定可控", text: "统一流程与规范，保障系统稳定与安全", icon: ShieldCheck },
  { title: "持续演进", text: "架构可演进，支持平滑迭代与能力扩展", icon: Gauge },
  { title: "工程落地", text: "重视工程化与自动化，确保可落地、可复制", icon: Wrench },
];

function ArchitecturePortal() {
  const nodes = [
    { title: "设备中心", lines: ["设备接入", "设备管理"], icon: Boxes, className: "left-[2%] top-[18%]" },
    { title: "视频中心", lines: ["视频监控", "回放与告警"], icon: Route, className: "right-[2%] top-[18%]" },
    { title: "配置中心", lines: ["参数配置", "策略管理"], icon: Wrench, className: "left-[2%] bottom-[16%]" },
    { title: "用户中心", lines: ["用户管理", "组织与角色"], icon: Users, className: "right-[2%] bottom-[16%]" },
  ];

  return (
    <div className="relative mx-auto aspect-[1.2] w-full max-w-[650px] overflow-hidden">
      <div className="absolute inset-0 bg-[url('/assets/backgrounds/digital-interface-bg.png')] bg-cover bg-center opacity-25" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,.1)_1px,transparent_1px)] bg-[size:34px_34px] opacity-45 [mask-image:radial-gradient(circle,black,transparent_75%)]" />
      <div className="absolute inset-[15%] rounded-full bg-blue-600/10 blur-3xl" />
      <div className="absolute left-1/2 top-[3%] z-30 -translate-x-1/2 rounded-lg border border-blue-400/25 bg-[#061327]/95 px-8 py-2.5 text-center text-xs text-slate-300">
        <strong className="block text-white">统一登录</strong>SSO
      </div>

      <span className="node-line absolute left-1/2 top-[13%] z-10 h-[22%] w-px bg-blue-400" />
      <span className="node-line absolute left-[25%] top-[41%] z-10 h-px w-[24%] rotate-[18deg] bg-blue-400" />
      <span className="node-line absolute right-[25%] top-[41%] z-10 h-px w-[24%] -rotate-[18deg] bg-blue-400" />
      <span className="node-line absolute left-[25%] top-[64%] z-10 h-px w-[25%] -rotate-[18deg] bg-blue-400" />
      <span className="node-line absolute right-[25%] top-[64%] z-10 h-px w-[25%] rotate-[18deg] bg-blue-400" />
      <span className="node-line absolute left-1/2 top-[63%] z-10 h-[20%] w-px bg-blue-400" />

      <div className="absolute left-1/2 top-[52%] z-20 h-40 w-40 -translate-x-1/2 -translate-y-1/2">
        <div className="absolute left-1/2 top-[68%] h-20 w-44 -translate-x-1/2 rounded-[50%] border border-blue-400/45 bg-blue-500/10 shadow-[0_0_45px_rgba(37,99,235,.35)]" />
        <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-blue-200/80 bg-gradient-to-br from-blue-400/65 via-blue-700/80 to-blue-950 shadow-[0_0_55px_rgba(37,99,235,.85)]" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <strong className="text-lg text-white">主应用</strong>
          <span className="text-lg font-semibold text-blue-100">Portal</span>
        </div>
      </div>

      <span className="absolute left-[18%] top-[45%] z-20 text-[11px] leading-5 text-blue-200">权限共享<br />RBAC</span>
      <span className="absolute right-[18%] top-[45%] z-20 text-center text-[11px] leading-5 text-blue-200">模块解耦<br />独立部署</span>
      <span className="absolute left-[52%] top-[69%] z-20 text-[11px] leading-5 text-blue-200">消息通信<br />事件驱动</span>

      {nodes.map(({ title, lines, icon: Icon, className }) => (
        <div key={title} className={`absolute z-30 flex w-[124px] items-center gap-2 rounded-lg border border-blue-400/30 bg-[#061327]/95 p-2.5 shadow-[0_0_26px_rgba(37,99,235,.14)] sm:w-[156px] sm:gap-3 sm:rounded-xl sm:p-3 ${className}`}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300 sm:h-10 sm:w-10"><Icon className="h-5 w-5 sm:h-6 sm:w-6" /></span>
          <span>
            <strong className="block text-[11px] text-white sm:text-sm">{title}</strong>
            {lines.map((line) => <small key={line} className="block text-[8px] leading-3 text-slate-500 sm:text-[9px] sm:leading-4">{line}</small>)}
          </span>
        </div>
      ))}

      <div className="absolute bottom-[1%] left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-blue-400/30 bg-[#061327]/95 px-4 py-2.5 shadow-[0_0_26px_rgba(37,99,235,.14)] sm:px-5 sm:py-3">
        <Gauge className="h-5 w-5 text-blue-300 sm:h-6 sm:w-6" />
        <span><strong className="block whitespace-nowrap text-xs text-white sm:text-sm">数据看板</strong><small className="block whitespace-nowrap text-[8px] text-slate-500 sm:text-[9px]">可视化大屏 · 统计分析</small></span>
      </div>
    </div>
  );
}

function PanelTitle({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-300/50 bg-blue-500/10 text-xs font-bold text-blue-200 shadow-[0_0_18px_rgba(37,99,235,.25)]">{number}</span>
      <h2 className="text-lg font-bold text-white sm:text-xl">{title}</h2>
    </div>
  );
}

function ArchitecturePanel({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <article className="glass tech-corner overflow-hidden rounded-xl p-5 sm:p-6"><div className="relative z-10"><PanelTitle number={number} title={title} />{children}</div></article>;
}

function MicroFrontendDiagram() {
  const apps = ["设备中心", "视频中心", "配置中心", "用户中心", "数据看板"];
  return (
    <div className="mt-6 grid gap-5 xl:grid-cols-[1fr_150px]">
      <div className="rounded-xl border border-blue-400/20 bg-slate-950/55 p-4">
        <div className="mx-auto flex w-32 flex-col items-center rounded-lg border border-blue-400/30 bg-blue-500/10 px-3 py-3 text-center">
          <SpriteIcon sheet="3d" col={2} row={0} className="h-12 w-12" />
          <strong className="text-sm text-white">主应用</strong><span className="text-xs text-blue-200">Portal</span>
        </div>
        <div className="mx-auto h-7 w-px bg-blue-400" />
        <div className="grid grid-cols-5 gap-2">
          {apps.map((app) => <div key={app} className="text-center"><span className="mx-auto flex h-8 w-8 rotate-45 items-center justify-center border border-blue-400/35 bg-blue-500/10 sm:h-9 sm:w-9"><Boxes className="h-4 w-4 -rotate-45 text-blue-300" /></span><span className="mt-2 block text-[8px] text-slate-400 sm:text-[9px]">{app}</span></div>)}
        </div>
        <div className="mt-4 rounded-lg border border-blue-400/20 bg-blue-500/5 px-3 py-2 text-center text-[9px] text-slate-400 sm:text-[10px]">公共基础层（UI 组件库 / 工具库 / 通信库 / 工具函数）</div>
      </div>
      <div className="grid grid-cols-2 gap-5 text-xs xl:grid-cols-1">
        {[
          ["主应用负责", ["统一登录", "菜单路由", "权限控制", "公共布局"]],
          ["子应用负责", ["独立开发", "独立构建", "独立部署"]],
        ].map(([title, items]) => <div key={title as string}><strong className="text-white">{title as string}</strong><ul className="mt-2 space-y-1.5 text-slate-400">{(items as string[]).map((item) => <li key={item} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-blue-400" />{item}</li>)}</ul></div>)}
      </div>
    </div>
  );
}

function PermissionDiagram() {
  const columns = [
    { title: "角色（Role）", icon: Users, items: ["管理员", "运营", "运维", "访客"] },
    { title: "权限（Permission）", icon: LockKeyhole, items: ["页面权限", "操作权限", "数据权限", "资源权限"] },
    { title: "菜单（Menu）", icon: Menu, items: ["设备管理", "视频中心", "数据看板", "系统设置"] },
  ];
  return (
    <>
      <div className="mt-6 grid items-stretch gap-3 sm:grid-cols-3">
        {columns.map(({ title, icon: Icon, items }, index) => <div key={title} className="relative rounded-xl border border-blue-400/20 bg-slate-950/55 p-4"><div className="flex items-center gap-2"><Icon className="h-4 w-4 text-blue-300" /><strong className="text-xs text-white">{title}</strong></div><div className="mt-3 space-y-2">{items.map((item) => <div key={item} className="flex items-center gap-2 text-[11px] text-slate-400"><span className="h-1.5 w-1.5 rounded-full bg-blue-400" />{item}</div>)}</div>{index < 2 && <span className="absolute -right-[15px] top-1/2 z-10 hidden -translate-y-1/2 text-blue-400 sm:block">→</span>}</div>)}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        {[["动态菜单生成", Menu], ["访问权限校验", KeyRound], ["操作权限控制", ShieldCheck]].map(([label, Icon]) => {
          const ItemIcon = Icon as LucideIcon;
          return <div key={label as string} className="flex items-center justify-center gap-2 rounded-lg border border-blue-400/15 bg-blue-500/5 px-3 py-2 text-[10px] text-slate-300"><ItemIcon className="h-4 w-4 text-blue-300" />{label as string}</div>;
        })}
      </div>
      <p className="mt-4 text-[11px] leading-6 text-slate-500">基于 RBAC 模型，实现细粒度权限控制与动态菜单生成，保障系统安全可控。</p>
    </>
  );
}

function DeploymentDiagram() {
  const steps: Array<[string, LucideIcon]> = [["代码提交", GitBranch], ["自动化打包", Boxes], ["版本 Tag", Tags], ["一键构建", Workflow], ["发布部署", Rocket]];
  return (
    <>
      <div className="mt-7 grid grid-cols-5 gap-2">
        {steps.map(([label, Icon], index) => <div key={label} className="relative text-center"><Icon className="mx-auto h-7 w-7 text-blue-400 sm:h-8 sm:w-8" /><span className="mt-2 block text-[9px] text-slate-300 sm:text-[10px]">{label}</span>{index < steps.length - 1 && <span className="absolute -right-2 top-2 hidden text-blue-500 sm:block">···→</span>}</div>)}
      </div>
      <div className="relative mt-6 min-h-44 rounded-xl border border-blue-400/15 bg-slate-950/45 p-4 sm:pr-32">
        <ul className="space-y-3">
          {[
            ["自动化打包", "统一构建脚本与环境配置，自动化构建各子应用"],
            ["版本 Tag", "规范化版本管理，支持回退与灰度发布"],
            ["多项目一键构建", "主应用与子应用并行构建，提高发布效率"],
            ["发布流程规范化", "标准化部署流程，多环境支持"],
          ].map(([title, text]) => <li key={title} className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" /><span><strong className="block text-xs text-white">{title}</strong><small className="text-[10px] leading-5 text-slate-500">{text}</small></span></li>)}
        </ul>
        <SpriteIcon sheet="3d" col={2} row={0} className="absolute bottom-3 right-3 hidden h-28 w-28 opacity-65 sm:block" />
      </div>
    </>
  );
}

export function ArchitecturePageContent() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-blue-400/10">
        <div className="absolute inset-0 bg-[url('/assets/backgrounds/digital-interface-bg.png')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020817] via-[#020817]/95 to-[#020817]/55" />
        <div className="shell relative grid min-h-[570px] items-center gap-8 py-10 lg:grid-cols-[.7fr_1.3fr]">
          <div className="relative z-10">
            <a href="/" className="mb-8 inline-flex items-center gap-2 text-xs text-slate-500 transition hover:text-white">← 返回</a>
            <h1 className="text-5xl font-black tracking-tight text-white sm:text-[58px]">架构设计</h1>
            <p className="mt-5 max-w-md text-xl font-semibold leading-9 text-slate-200">围绕复杂业务系统，构建可拆分、可扩展、可独立部署的前端架构体系</p>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-400">基于微前端与统一治理思想，打造主应用 + 多子应用的协同架构，实现统一登录、统一权限、动态菜单、消息通信与独立部署，支撑大型平台长期稳定、高效演进。</p>
            <div className="mt-8 flex flex-wrap gap-3">{heroTags.map((tag) => <span key={tag} className="tag"><Code2 className="mr-1.5 h-3.5 w-3.5" />{tag}</span>)}</div>
          </div>
          <ArchitecturePortal />
        </div>
      </section>

      <section className="py-8">
        <div className="shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ value, title, note, sprite }) => <article key={value} className="glass glass-hover min-h-32 rounded-xl p-5"><div className="relative z-10 flex items-center gap-4"><SpriteIcon sheet="3d" col={sprite[0]} row={sprite[1]} className="h-16 w-16 shrink-0" /><div><strong className="metric-value block text-[34px] font-black leading-none">{value}</strong><span className="mt-2 block text-xs leading-5 text-slate-300">{title}</span><span className="block text-xs leading-5 text-slate-400">{note}</span></div></div></article>)}
        </div>
      </section>

      <section className="pb-8">
        <div className="shell grid gap-5 lg:grid-cols-2">
          <ArchitecturePanel number="01" title="微前端架构设计"><MicroFrontendDiagram /></ArchitecturePanel>
          <ArchitecturePanel number="02" title="系统分层设计">
            <div className="mt-6 space-y-3">
              {layers.map(({ title, text, icon: Icon }, index) => <div key={title} className="grid grid-cols-[125px_1fr] overflow-hidden rounded-lg border border-blue-400/20 bg-slate-950/50 sm:grid-cols-[150px_1fr]"><div className="flex items-center gap-2 bg-gradient-to-r from-blue-600/45 to-blue-500/15 px-3 py-3 sm:gap-3 sm:px-4"><Icon className="h-5 w-5 text-blue-200" /><strong className="text-xs text-white sm:text-sm">{title}</strong></div><div className="relative flex items-center px-3 py-3 text-[10px] leading-5 text-slate-400 sm:px-5 sm:text-xs">{text}{index < layers.length - 1 && <span className="absolute -bottom-3 left-1/2 z-10 text-blue-500">↓</span>}</div></div>)}
            </div>
          </ArchitecturePanel>
          <ArchitecturePanel number="03" title="统一权限与菜单体系"><PermissionDiagram /></ArchitecturePanel>
          <ArchitecturePanel number="04" title="多项目部署与版本管理"><DeploymentDiagram /></ArchitecturePanel>
        </div>
      </section>

      <section className="pb-12">
        <div className="shell">
          <div className="glass overflow-hidden rounded-xl p-6">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold text-white">我的架构设计原则</h2>
              <div className="mt-7 grid gap-5 sm:grid-cols-2 md:grid-cols-5 md:gap-0">
                {principles.map(({ title, text, icon: Icon }, index) => <div key={title} className={`px-3 py-2 md:px-5 ${index > 0 ? "md:border-l md:border-blue-400/10" : ""}`}><span className="flex h-12 w-12 items-center justify-center rounded-full border border-blue-400/30 bg-blue-500/10 text-blue-300 shadow-[0_0_22px_rgba(37,99,235,.2)]"><Icon className="h-6 w-6" /></span><h3 className="mt-4 font-bold text-white">{title}</h3><p className="mt-2 text-[11px] leading-5 text-slate-500">{text}</p></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
