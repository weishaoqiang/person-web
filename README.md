# Codex 个人网站开发资料包

这个资料包用于交给 Codex / Cursor / Claude Code 进行个人网站工程开发。

## 目录说明

```txt
docs/
  codex-master-prompt.md      # 给 Codex 的总任务 Prompt
  design-style.md             # 整站设计风格说明
  routes.md                   # 路由规划
  component-plan.md           # 组件拆分建议

prompts/
  home.md                     # 首页开发 Prompt
  projects.md                 # 项目案例与项目详情页 Prompt
  architecture.md             # 架构设计页 Prompt
  engineering.md              # 工程实践页 Prompt
  about.md                    # 关于我页 Prompt
  contact.md                  # 联系我页 Prompt
  blog.md                     # 技术博客页 Prompt

designs-svg/
  home.svg
  project-detail.svg
  architecture.svg
  engineering.svg
  about.svg
  contact.svg
  blog.svg
```

## 推荐使用方式

1. 先把整个资料包复制到项目根目录。
2. 让 Codex 先读取 `docs/codex-master-prompt.md`。
3. 让 Codex 根据 `docs/routes.md` 和 `docs/component-plan.md` 搭项目骨架。
4. 再逐页读取 `prompts/*.md` 和对应的 `designs-svg/*.svg` 实现页面。
5. 页面开发顺序建议：
   - 首页
   - 项目详情页模板
   - 三个项目详情页
   - 架构设计页
   - 工程实践页
   - 关于我页
   - 联系我页
   - 技术博客页

## GitHub Pages 发布

本项目已配置为 Next.js 静态导出模式：

```bash
npm run build
```

构建完成后，静态网站包位于：

```txt
out/
```

发布到 GitHub Pages 时，可以直接使用仓库内置的 GitHub Actions：

1. 将项目推送到 GitHub 仓库。
2. 进入 GitHub 仓库 `Settings` → `Pages`。
3. `Build and deployment` 的 `Source` 选择 `GitHub Actions`。
4. 推送到 `main` 或 `master` 后，会自动构建并发布 `out/`。

如果仓库名是 `用户名.github.io`，站点会部署在根路径；如果是普通项目仓库，工作流会自动使用 `/<仓库名>` 作为访问前缀。
