/*
[INPUT]: Vue 编译插件
[OUTPUT]: 相对资源路径与开发端口
[POS]: Vite 构建入口
[PROTOCOL]: Update this header on change, then check AGENTS.md
*/
import vue from "@vitejs/plugin-vue";
export default { base: "./", plugins: [vue()], server: { port: 5174 } };
