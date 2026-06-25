# Codex 视觉资源使用提示词

> 用途：本文件用于指导 Codex 在开发个人网站时，如何使用 `public/assets` 中的图标、背景图和页面参考图。请在开始实现页面样式前先读取本文件。

---

## 一、资源使用总原则

本项目的视觉风格是：**深色科技感 + 前端架构师气质 + Dashboard 信息展示风格**。

实现页面时，请遵循以下原则：

1. **PNG 页面参考图是高保真视觉方向**  
   `page-references/` 下的图片用于理解最终页面的视觉氛围、卡片密度、发光效果、布局节奏和整体质感。

2. **背景图用于增强页面氛围，不要喧宾夺主**  
   背景图应以低透明度、遮罩、渐变叠加方式使用，不要让背景干扰文字阅读。

3. **图标图集是视觉参考与裁切素材**  
   `icons/` 下目前是图标合集图片，不是单个 SVG icon。开发时优先使用 `lucide-react` 或自定义 CSS/SVG 图标实现同类视觉；如果需要使用图集，可作为背景图裁切或后续拆分素材。

4. **保持统一视觉语言**  
   全站统一使用深色背景、蓝色/青色/紫色发光点缀、玻璃拟态卡片、细边框、轻微阴影和网格/粒子装饰。

---

## 二、资源目录说明

建议将本资源包复制到项目：

```txt
public/assets/
├── icons/
│   ├── tech-line-icons-sheet.png
│   └── tech-3d-icons-sheet.png
├── backgrounds/
│   ├── futuristic-network-hero-bg.png
│   ├── abstract-tech-section-bg.png
│   ├── dashboard-panel-bg.png
│   ├── digital-interface-bg.png
│   └── cool-digital-network-bg.png
└── page-references/
    ├── home-reference.png
    ├── project-detail-reference.png
    ├── architecture-reference.png
    ├── engineering-reference.png
    └── about-contact-reference.png
```

---

## 三、背景图使用建议

### 1. 首页 Hero 背景

推荐使用：

```txt
/assets/backgrounds/futuristic-network-hero-bg.png
```

用途：
- 首页首屏 Hero
- 大标题区域
- 架构拓扑视觉区域

实现建议：

```tsx
<section className="relative overflow-hidden bg-slate-950">
  <div className="absolute inset-0 bg-[url('/assets/backgrounds/futuristic-network-hero-bg.png')] bg-cover bg-center opacity-45" />
  <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-950/30" />
  <div className="relative z-10">页面内容</div>
</section>
```

---

### 2. 架构设计页背景

推荐使用：

```txt
/assets/backgrounds/abstract-tech-section-bg.png
/assets/backgrounds/digital-interface-bg.png
```

用途：
- `/architecture` 页面首屏
- 微前端架构图模块背景
- 系统分层设计模块背景

视觉目标：
- 中心 Portal
- 多节点连接
- 蓝色发光网格
- 架构拓扑感

实现建议：

```tsx
<div className="absolute inset-0 bg-[url('/assets/backgrounds/digital-interface-bg.png')] bg-cover bg-center opacity-25" />
<div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/90 to-slate-950" />
```

---

### 3. 工程实践页背景

推荐使用：

```txt
/assets/backgrounds/cool-digital-network-bg.png
/assets/backgrounds/dashboard-panel-bg.png
```

用途：
- `/engineering` 页面 Hero
- CI/CD 流水线模块
- 性能监控模块
- AI 辅助开发模块

视觉目标：
- 自动化流程
- 无限循环/DevOps 感
- 代码窗口与数据监控面板
- 工程效率提升

---

### 4. 项目详情页背景

推荐使用：

```txt
/assets/backgrounds/dashboard-panel-bg.png
/assets/backgrounds/digital-interface-bg.png
```

用途：
- `/projects/[slug]` 项目详情页
- 蜂巢管控平台：Dashboard / 中国地图 / 实时视频风格
- 全息隧道数据孪生：3D 场景 / 数字孪生风格
- 银行智慧网点：地图 + 大屏 + 数据分析风格

---

### 5. About / Contact 背景

推荐使用：

```txt
/assets/backgrounds/abstract-tech-section-bg.png
```

用途：
- `/about` 顶部个人技术画像区域
- `/contact` 联系卡片区域

视觉目标：
- 克制、专业、清晰
- 不要比项目页和架构页更复杂
- 重点突出个人可信度与联系入口

---

## 四、图标使用建议

### 1. 线性蓝光图标集

文件：

```txt
/assets/icons/tech-line-icons-sheet.png
```

适合表达：
- 首页导航
- 技能标签
- 小型能力卡片
- 联系方式图标
- 下载、邮件、GitHub、博客、代码、菜单等基础图标

推荐 Codex 实现方式：

优先用 `lucide-react` 生成对应线性图标，并用蓝色发光样式模拟图集风格。

示例：

```tsx
import { Code2, Mail, Download, GitBranch, Layers, Home } from 'lucide-react'

<div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 shadow-[0_0_24px_rgba(59,130,246,0.25)]">
  <Code2 className="h-5 w-5 text-blue-300" />
</div>
```

---

### 2. 3D 科技图标集

文件：

```txt
/assets/icons/tech-3d-icons-sheet.png
```

适合表达：
- 重点项目卡片
- 指标卡
- 架构模块
- 工程实践模块
- 大型能力入口

推荐 Codex 实现方式：

不要直接在页面中整张展示图集。可以：

1. 先使用 `lucide-react` + CSS 发光卡片模拟；
2. 后续如果需要更精细，再把图集拆成单独 PNG；
3. 在卡片中使用简单的 3D 方块 CSS 或发光 icon 容器替代。

示例：

```tsx
<div className="relative rounded-2xl border border-blue-400/20 bg-slate-900/70 p-6 backdrop-blur-xl">
  <div className="absolute right-4 top-4 h-20 w-20 rounded-2xl bg-blue-500/10 blur-2xl" />
  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/30 to-cyan-400/10 shadow-[0_0_35px_rgba(59,130,246,0.35)]">
    <Layers className="h-7 w-7 text-cyan-300" />
  </div>
  <h3 className="text-lg font-semibold text-white">微前端架构</h3>
</div>
```

---

## 五、页面参考图使用说明

### home-reference.png

用途：
- 首页整体视觉参考
- Hero 区左文案右架构拓扑图
- 能力卡片、指标卡、精选项目卡片布局

Codex 实现要求：
- 页面不要做成普通简历站
- 保持 Dashboard 式信息密度
- Hero 右侧可用 CSS/SVG 构造 Portal 拓扑图
- 卡片使用玻璃拟态和蓝色发光边框

---

### project-detail-reference.png

用途：
- 项目详情页高保真参考
- 尤其适合蜂巢管控平台详情页

Codex 实现要求：
- 项目详情页必须包含：标题区、指标卡、背景、技术挑战、架构设计、技术实现、成果价值、相关项目
- 页面内容来自 `data/projects.ts`，不要写死
- 首个项目为“蜂巢管控平台”，其余项目复用详情页模板

---

### architecture-reference.png

用途：
- `/architecture` 页面参考

Codex 实现要求：
- 中心视觉为主应用 Portal + 子应用节点
- 内容突出微前端、系统分层、权限菜单、多项目部署
- 使用蓝色发光连线、节点卡片、指标卡

---

### engineering-reference.png

用途：
- `/engineering` 页面参考

Codex 实现要求：
- 表达工程化、自动化、性能优化、AI辅助开发和团队协作
- 可使用 DevOps 流水线、代码窗口、性能图表等视觉模块
- 注意：AI 辅助开发只表达“使用 AI 工具提升效率”，不要写成 AI 产品开发经验

---

### about-contact-reference.png

用途：
- `/about` 和 `/contact` 页面参考

Codex 实现要求：
- About 页面突出个人可信度、职业经历、能力方向、工程理念
- Contact 页面突出邮箱、GitHub、简历下载、远程/南宁机会、合作方向
- 视觉比首页和项目页更克制，强调清晰与转化

---

## 六、全站通用视觉样式要求

请优先使用以下 Tailwind 风格：

```txt
背景：bg-slate-950 / bg-[#050B18]
卡片：bg-slate-900/60 backdrop-blur-xl border border-blue-400/20
文字主色：text-white
文字次色：text-slate-300 / text-slate-400
高亮色：text-blue-300 / text-cyan-300 / text-violet-300
按钮：bg-blue-600 hover:bg-blue-500
发光：shadow-[0_0_40px_rgba(59,130,246,0.25)]
圆角：rounded-2xl / rounded-3xl
边框：border-blue-400/20
```

背景叠加建议：

```tsx
<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.18),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(14,165,233,0.12),transparent_30%)]" />
<div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(59,130,246,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(59,130,246,0.08)_1px,transparent_1px)] bg-[size:64px_64px] opacity-20" />
```

---

## 七、Codex 开发任务提示词

请按以下要求实现视觉资源接入：

```md
请读取 public/assets 中的视觉资源，并按照以下规则使用：

1. page-references 目录中的 PNG 是最终视觉风格参考，开发页面时要尽量接近这些高保真参考图的整体氛围。
2. backgrounds 目录中的图片用于页面 Hero、模块背景和装饰层，请使用低透明度、渐变遮罩和绝对定位方式叠加，避免影响文字可读性。
3. icons 目录中的图片是图标风格参考，不要直接整张展示；页面内图标优先使用 lucide-react 或自定义 SVG 实现，并用蓝色发光、玻璃拟态容器统一风格。
4. 全站保持深色科技风、蓝色发光边框、卡片式布局、Dashboard 信息密度。
5. 所有页面都要响应式适配，移动端隐藏或简化复杂背景图与大型装饰元素。
6. 背景图必须使用 next/image 或 CSS background-image 合理加载，注意性能，不要在一个页面叠加过多大图。
7. 页面开发以内容可读性优先，视觉效果服务于个人品牌与专业感，不要过度炫技。
```

---

## 八、性能注意事项

1. 背景图尽量只用于 Hero 或大型模块，不要每个卡片都使用大图。
2. 对背景图使用 `opacity`、`mask-image` 或渐变遮罩时，确保文字对比度足够。
3. 移动端可以降低背景图透明度，或只保留渐变和网格效果。
4. 图标优先使用矢量组件，不要频繁裁切大图集。
5. 页面参考图只作为开发参考，不应被直接渲染到最终页面中。

---

## 九、推荐页面资源映射表

| 页面 | 推荐背景 | 推荐参考图 | 视觉重点 |
|---|---|---|---|
| 首页 `/` | futuristic-network-hero-bg.png | home-reference.png | Hero、能力卡、项目卡、指标卡 |
| 项目详情 `/projects/[slug]` | dashboard-panel-bg.png | project-detail-reference.png | 项目指标、挑战、架构、成果 |
| 架构设计 `/architecture` | digital-interface-bg.png | architecture-reference.png | Portal 拓扑、系统分层、权限、部署 |
| 工程实践 `/engineering` | cool-digital-network-bg.png | engineering-reference.png | AI辅助、CI/CD、性能、团队协作 |
| 关于我 `/about` | abstract-tech-section-bg.png | about-contact-reference.png | 个人可信度、经历、理念 |
| 联系我 `/contact` | abstract-tech-section-bg.png | about-contact-reference.png | 邮箱、GitHub、简历下载、合作方向 |
| 技术博客 `/blog` | abstract-tech-section-bg.png | home-reference.png | 文章卡片、分类、技术沉淀 |

---

## 十、最终目标

最终开发效果应该像一个成熟的技术产品官网，而不是普通简历页：

- 第一眼看到的是专业、稳定、高级；
- 页面能够体现复杂系统和前端架构能力；
- 图标与背景增强科技感，但不抢内容；
- 所有模块统一使用深色卡片、发光边框和清晰信息层级；
- 面试官或客户打开后，可以快速理解个人能力与项目价值。
