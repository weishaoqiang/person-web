# 个人网站视觉资源包

本资源包用于韦少强个人网站开发，建议放入项目：

```txt
public/assets/
├── icons/
├── backgrounds/
└── page-references/
```

## 目录说明

### icons/
- `tech-line-icons-sheet.png`：蓝色发光线性图标合集，适合拆分为导航、模块、小卡片图标。
- `tech-3d-icons-sheet.png`：3D 科技图标合集，适合用于能力卡片、指标卡、项目模块装饰。

### backgrounds/
- `futuristic-network-hero-bg.png`：适合首页 Hero、架构设计页 Hero 背景。
- `abstract-tech-section-bg.png`：适合关于我、联系我、普通内容区背景。
- `dashboard-panel-bg.png`：适合项目案例、数据大屏、设备管理相关模块。
- `digital-interface-bg.png`：适合工程实践、自动化流水线、AI 辅助开发模块。
- `cool-digital-network-bg.png`：适合通用深色科技背景、页面底图区块。

### page-references/
这些是页面高保真参考图，给 Codex / Cursor / Claude Code 理解最终视觉风格使用：
- `home-reference.png`
- `project-detail-reference.png`
- `architecture-reference.png`
- `engineering-reference.png`
- `about-contact-reference.png`

## 使用建议

1. PNG 高保真参考图用于确定最终视觉氛围。
2. 背景图建议作为 CSS `background-image` 使用，叠加深色蒙层和渐变。
3. 图标集可以先整体裁切，也可以作为设计参考，让 Codex 使用 lucide-react / CSS 复刻相同风格。
4. 推荐全站风格：深色背景、蓝色发光边框、玻璃拟态卡片、科技网格、轻微粒子和 3D 方块装饰。

## Tailwind 背景使用示例

```tsx
<section className="relative overflow-hidden bg-slate-950">
  <div className="absolute inset-0 bg-[url('/assets/backgrounds/futuristic-network-hero-bg.png')] bg-cover bg-center opacity-60" />
  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/80 to-slate-950" />
  <div className="relative z-10 mx-auto max-w-7xl px-6 py-24">
    页面内容
  </div>
</section>
```

## Codex 提示词补充

请以 `page-references/` 中的 PNG 作为最终视觉风格参考，以 `backgrounds/` 作为可直接使用的模块背景素材，以 `icons/` 作为图标风格参考。实现时优先使用 CSS、Tailwind、SVG、lucide-react 复刻图标与发光效果，不要把整张参考图直接作为页面截图使用。
