# Sakurayae · Personal Site

个人网站 hub：`https://sakurayae2.github.io/`

把三个站点连在一起：

| 站点 | 地址 | 仓库 |
| --- | --- | --- |
| 个人网站（本仓库） | https://sakurayae2.github.io/ | `Sakurayae2/Sakurayae2.github.io` |
| 博客 / 笔记 | https://sakurayae2.github.io/my-vue-blog/ | `Sakurayae2/my-vue-blog` |
| AI 前端作品集 | https://sakurayae2.github.io/ai-work/ | `Sakurayae2/ai-work` |

## 本地开发

```bash
npm install
npm run dev
```

默认地址：`http://localhost:5173/`

## 构建与发布

```bash
npm run build
npm run deploy
```

`deploy` 会把 `dist/` 推到本仓库的 `gh-pages` 分支，并带 `.nojekyll`。

不要在本仓库执行 `git push origin main` 来发布页面：GitHub Pages 的部署源是 `gh-pages` 分支，`main` 只存源码。

## 结构

```
src/
  components/
    SiteNav.vue        顶部导航 + 移动端全屏菜单
    OrbCanvas.vue      粒子球 + 轨道环（原生 canvas / SVG）
    WorkCard.vue       3D tilt + spotlight 入口卡
    SiteFooter.vue     页脚
    CustomCursor.vue   自定义光标（仅精确指针）
    ScrollProgress.vue 顶部阅读进度
    IntroOverlay.vue   首次访问的开场遮罩
  directives/
    magnetic.ts        磁吸按钮指令
  views/
    Home.vue           首页全部区块
  router/
    index.ts           hash 路由，只保留首页
  style.css            设计 token / reset / 公共组件
```

## 设计约定

- 底色 `#05060a`，主色 `#6ea8ff`，辅色 `#ff79b0`、`#7df0cf`。
- 标题用 Bahnschrift / 苹方，英文点缀用 Georgia 斜体。
- 动效都尊重 `prefers-reduced-motion`；移动端关闭自定义光标与磁吸。
- 首页只展示作品与笔记两个入口，不放自我表扬式文案。

## 部署注意

- 本仓库部署在根路径，Vite `base` 为 `/`。
- 博客部署在 `/my-vue-blog/`，作品集部署在 `/ai-work/`，跳转用绝对路径，避免 hash 路由下相对路径解析错误。
