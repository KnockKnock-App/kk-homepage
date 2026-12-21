<div align="center">
  <img src="./src/assets/knock.svg" alt="叩叩" width="76" />
  <h1>叩叩 KnockKnock · 产品主页</h1>
  <p><strong>轻敲两下，话就到了。</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Vue-3-087E66?logo=vuedotjs&logoColor=white" alt="Vue 3" />
    <img src="https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white" alt="Vite 7" />
    <img src="https://img.shields.io/badge/Node.js-24-417E38?logo=nodedotjs&logoColor=white" alt="Node.js 24" />
    <img src="https://img.shields.io/badge/pnpm-11.5.2-F69220?logo=pnpm&logoColor=white" alt="pnpm 11.5.2" />
  </p>
  <p>
    <a href="#界面预览">界面预览</a> ·
    <a href="#快速开始">快速开始</a> ·
    <a href="#接入网页版">接入网页版</a> ·
    <a href="#部署">部署</a> ·
    <a href="#参与贡献">参与贡献</a>
  </p>
</div>

叩叩是一款支持好友私聊、多人群聊和兴趣社区的聊天应用。这个仓库是它的产品宣传页，用 Vue 3 和 Vite 构建，可以独立运行，无需启动聊天服务。

## 界面预览

![桌面端运行截图，展示首屏气泡插画、互动聊天窗口、功能介绍和常见问题](./docs/1440.png)

<details>
  <summary><strong>查看移动端完整截图 · 390 px</strong></summary>
  <p align="center">
    <img src="./docs/390.png" alt="移动端运行截图，展示折叠导航、头像会话栏和单列功能介绍" width="320" />
  </p>
</details>

### 试试聊天演示

- 选择「周末出逃计划」或点击好友头像，切换群聊和私聊。桌面端还可以按名称搜索会话。
- 输入一条消息，按回车或点击发送。切换到其他会话再回来，消息仍在。
- 点击聊天窗口右上角的月亮或太阳，切换演示区的明暗主题。

演示使用示例会话。试发的消息只保存在当前页面的内存中，刷新后清空，不会发送给真实用户。

## 快速开始

建议使用与部署工作流一致的 Node.js 24 和 pnpm 11.5.2。克隆私有仓库需要访问权限。

```bash
git clone https://github.com/KnockKnock-App/kk-homepage.git
cd kk-homepage
pnpm install --frozen-lockfile
pnpm dev
```

打开 [http://localhost:5174](http://localhost:5174)。如果端口已被占用，请使用 Vite 在终端输出的地址。

| 命令 | 用途 |
| --- | --- |
| `pnpm dev` | 启动开发服务器，支持热更新 |
| `pnpm build` | 生成可直接部署的 `dist/` 静态文件 |
| `pnpm preview` | 在本地预览上一次构建的产物 |

## 接入网页版

默认情况下，首页的体验按钮会聚焦聊天演示。要让按钮打开实际客户端，在构建时设置 `VITE_CLIENT_URL`。例如，客户端运行在本机 5173 端口时，可用以下命令联调。

```bash
VITE_CLIENT_URL=http://localhost:5173/ pnpm dev
```

这个地址会写入前端产物，请勿包含令牌或其他凭据。修改线上地址后需重新构建并部署。

## 部署

**静态托管** · 运行 `pnpm build`，将 `dist/` 中的内容发布到静态站点。项目使用相对资源路径，可部署到域名根目录或 `/kk-homepage/` 等子路径。

**GitHub Pages** · 仓库提供 [部署工作流](./.github/workflows/pages.yml)。使用前请确认仓库所属套餐支持 Pages，尤其是私有仓库。

1. 在仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设为 **GitHub Actions**。
2. 如需跳转到正式客户端，在 **Settings → Secrets and variables → Actions → Variables** 中添加仓库变量 `VITE_CLIENT_URL`，填写完整的网页版地址。
3. 推送到 `main`，或在 **Actions → Deploy GitHub Pages → Run workflow** 中选择 `main` 手动运行。部署成功后，在工作流的部署记录中查看站点地址。

## 参与贡献

欢迎通过 Issue 反馈问题，或提交 Pull Request。修改前可从这些文件入手。

| 路径 | 内容 |
| --- | --- |
| [src/App.vue](./src/App.vue) | 首页文案、会话数据和演示交互 |
| [src/style.css](./src/style.css) | 响应式布局、主题配色和聊天气泡 |
| [src/assets/](./src/assets/) | 品牌图标与首屏插画 |
| [docs/](./docs/) | 桌面端与移动端运行截图 |

提交前请运行 `pnpm build`。如果改动影响界面，请检查 1440 px 和 390 px 两种视口，并在 Pull Request 中附上对比截图。
