# kk-homepage
Vue 3 + Vite 7 静态宣传页。依赖版本见 pnpm-lock.yaml。
index.html 载入 src/main.js，knock.svg 来自网页客户端。
src/ 包含页面、样式与插画。1440.png 和 390.png 为页面截图。
vite.config.js 使用相对路径。pnpm dev 默认使用 5174。
pnpm build 输出 dist/。构建前设置 VITE_CLIENT_URL 指向网页版。
未设置时，体验入口聚焦本地演示。
[PROTOCOL]: Update this header on change, then check AGENTS.md
