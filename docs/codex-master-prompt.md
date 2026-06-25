# Codex 总任务 Prompt：韦少强个人网站开发

你现在是一个资深前端工程师，请基于本项目中的需求文档、页面 Prompt 和 SVG 设计稿，实现一个高级前端架构工程师个人网站。

## 一、项目目标

开发一个用于求职与个人品牌展示的技术型个人网站，核心定位是：

**前端架构工程师｜复杂系统与工程效率优化**

网站需要突出以下能力：

1. 10年+前端开发经验
2. 复杂系统建设经验
3. 微前端架构与多项目整合经验
4. 实时视频、IoT、数字孪生、数据可视化项目经验
5. CI/CD、性能优化、工程化、团队协作经验
6. AI辅助开发经验：注意，这里不是 AI 应用开发经验，而是使用 AI 工具提升编码、调试、文档整理和方案设计效率的工程实践经验

## 二、技术栈要求

请使用以下技术栈：

- Next.js 14 或以上版本
- TypeScript
- Tailwind CSS
- App Router
- 静态内容数据文件
- Markdown 可预留，但当前先做静态页面
- 适配 Vercel 部署

## 三、页面路由

```txt
/
首页

/projects
项目案例列表页，可简化为项目入口页

/projects/hive-control-platform
蜂巢管控平台项目详情页

/projects/tunnel-digital-twin
全息隧道数据孪生系统项目详情页

/projects/smart-bank-branch
银行智慧网点系统项目详情页

/architecture
架构设计页

/engineering
工程实践页

/blog
技术博客页，可先做静态列表

/about
关于我页

/contact
联系我页
```

## 四、设计风格要求

整体采用深色科技风，参考本项目 `designs-svg/` 下的 SVG 设计稿。

视觉关键词：

- 深色背景
- 科技蓝高亮
- 微弱发光边框
- 卡片式布局
- 架构图 / 流程图 / 指标卡
- 简洁、专业、工程感、架构感
- 不要过度炫技，不要做成花哨动画站

推荐颜色：

```txt
背景主色：#020617 / #07111f / #0b1220
卡片背景：rgba(15, 23, 42, 0.72)
边框色：rgba(59, 130, 246, 0.28)
主高亮：#3b82f6
辅助高亮：#22d3ee / #8b5cf6
正文：#cbd5e1
标题：#f8fafc
弱文本：#94a3b8
```

字体：

- 中文优先使用系统字体：`-apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", sans-serif`
- 英文可使用 Inter

## 五、目录结构建议

```txt
app/
  page.tsx
  layout.tsx
  globals.css
  projects/
    page.tsx
    [slug]/
      page.tsx
  architecture/
    page.tsx
  engineering/
    page.tsx
  blog/
    page.tsx
  about/
    page.tsx
  contact/
    page.tsx

components/
  layout/
    Header.tsx
    Footer.tsx
    Container.tsx
  common/
    SectionTitle.tsx
    MetricCard.tsx
    Tag.tsx
    GlowCard.tsx
    CTAButton.tsx
  home/
  projects/
  architecture/
  engineering/
  about/
  contact/
  blog/

data/
  site.ts
  home.ts
  projects.ts
  architecture.ts
  engineering.ts
  about.ts
  contact.ts
  blog.ts

public/
  resume.pdf
  designs/
```

## 六、开发原则

1. 页面文案尽量从 `data/` 中读取，不要全部硬编码在 JSX 中。
2. 组件需要复用，避免一个页面一个巨大 TSX 文件。
3. 先实现静态版本，不需要接后端。
4. 先保证视觉还原、响应式和内容正确，再考虑复杂动效。
5. 移动端要自然降级：双栏改为单栏，架构图可简化为纵向卡片。
6. 所有页面顶部 Header 和底部 Footer 风格统一。
7. 每页需要设置基础 SEO metadata。
8. 所有按钮要有明确 href，例如项目页、联系页、简历下载。
9. 图形元素可使用 CSS、SVG 或 div 组合实现，不要求完全复刻 SVG，但视觉层级要接近。

## 七、实施顺序

1. 初始化项目、Tailwind、全局主题、Header、Footer
2. 实现首页 `/`
3. 实现项目数据结构与项目详情模板
4. 实现三个项目详情页
5. 实现架构设计页 `/architecture`
6. 实现工程实践页 `/engineering`
7. 实现关于我页 `/about`
8. 实现联系我页 `/contact`
9. 实现技术博客页 `/blog`
10. 做响应式、SEO、细节优化

## 八、验收标准

1. 页面整体风格接近 `designs-svg/` 中的 SVG 设计稿
2. 首页 30 秒内能看出这是高级前端 / 前端架构方向个人网站
3. 项目详情页能体现复杂系统能力，而不是普通项目列表
4. 架构设计页能体现微前端、权限、系统拆分、多项目部署
5. 工程实践页能体现 CI/CD、性能优化、AI辅助开发、团队协作
6. About 页面能建立个人可信度
7. Contact 页面能明确引导联系、查看项目、下载简历
8. 代码结构清晰，方便继续扩展 Blog
