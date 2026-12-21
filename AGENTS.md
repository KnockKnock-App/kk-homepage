# kk-homepage
Vue 3 + Vite 7 静态宣传页。依赖版本见 pnpm-lock.yaml。
README.md 说明界面预览、本地运行和静态部署。
index.html 载入 src/main.js。
src/ 包含页面、样式与插画。
docs/ 存放桌面端和移动端宣传截图。
.github/workflows/ 定义 GitHub Pages 部署。
vite.config.js 使用相对路径。pnpm dev 默认使用 5174。
pnpm build 输出 dist/。构建前设置 VITE_CLIENT_URL 指向网页版。
未设置时，体验入口聚焦本地演示。
[PROTOCOL]: Update this header on change, then check AGENTS.md
