<!--
[INPUT]: Vue、本地品牌图标和 Lucide
[OUTPUT]: 首页与聊天演示
[POS]: 根组件，仅在内存保存消息
[PROTOCOL]: Update this header on change, then check AGENTS.md
-->
<script setup>
import { ref, nextTick } from "vue";
import {
  ArrowUpRight,
  ArrowRight,
  MessageCircle,
  Users,
  Compass,
  Send,
  ChevronDown,
  Search,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-vue-next";
import logo from "./assets/knock.svg";
const client = import.meta.env.VITE_CLIENT_URL;
const rooms = ref([
  [
    "周末出逃计划",
    "🌄",
    "5 人群聊",
    [
      "周六去海边看日落，有人一起吗？",
      "我来！带上相机 📷",
      "那我负责带些好吃的！",
    ],
  ],
  [
    "橘子汽水",
    "🍊",
    "好友",
    ["今天的晚霞好像橘子汽水呀", "好巧，我也刚拍了一张！"],
  ],
  ["阿树", "🌳", "好友", ["新学了一首曲子，想听吗？", "快发来听听！"]],
  [
    "咖啡研究所",
    "☕",
    "8 人群聊",
    ["楼下新开了一家咖啡店", "明早一起去？", "九点门口见！"],
  ],
]);
const current = ref(0),
  draft = ref(""),
  log = ref(),
  dark = ref(false),
  menu = ref(false),
  query = ref("");
function mine(j) {
  return j === 1 || j > 2 || ([1, 2].includes(current.value) && j === 2);
}
async function show(i) {
  current.value = i;
  draft.value = "";
  await nextTick();
  log.value.scrollTop = log.value.scrollHeight;
}
function send() {
  if (!draft.value.trim()) return;
  rooms.value[current.value][3].push(draft.value.trim());
  show(current.value);
}
const features = [
  [
    MessageCircle,
    "好友私聊",
    "用叩叩号找到好友，分享照片和文件，引用消息接着聊。",
  ],
  [Users, "多人群聊", "拉上几个朋友建个群，从约饭到旅行，一起敲定计划。"],
  [Compass, "兴趣社区", "按分类找帖子，写下你的想法，在讨论里认识新朋友。"],
];
function focusDemo() {
  menu.value = false;
  document.querySelector("form input").focus({ preventScroll: true });
}
</script>
<template>
  <header id="top">
    <a class="brand" href="#top"
      ><img :src="logo" alt="" />叩叩 <b>KnockKnock</b></a
    >
    <nav :class="{ open: menu }" @click="menu = false">
      <a href="#top">首页</a><a href="#demo">界面展示</a
      ><a href="#features">功能特色</a><a href="#faq">常见问题</a>
    </nav>
    <a class="btn" :href="client || '#demo'" @click="!client && focusDemo()"
      >{{ client ? "打开网页版" : "立即体验" }}<ArrowUpRight size="18"
    /></a>
    <button
      class="mobile"
      aria-label="导航"
      :aria-expanded="menu"
      @click="menu = !menu"
    >
      <component :is="menu ? X : Menu" />
    </button>
  </header>
  <main>
    <section class="hero">
      <h1>
        轻敲两下，<br /><span
          >话就到了<svg viewBox="0 0 300 20">
            <path
              d="M4 16 Q120 -3 294 11 Q125 7 4 20"
              fill="#59d9a5"
            /></svg></span
        >。
      </h1>
      <p>和好友聊日常，在群里约周末，去社区遇见同好。</p>
      <div class="actions">
        <a class="btn" :href="client || '#demo'" @click="!client && focusDemo()"
          >{{ client ? "打开网页版" : "试发一条消息"
          }}<ArrowRight size="20" /></a
        ><a href="#features">了解更多<ChevronDown size="18" /></a>
      </div>
    </section>
    <section id="demo" :class="{ dark }">
      <div class="bar">
        <i></i><i></i><i></i><strong>叩叩 KnockKnock</strong
        ><button @click="dark = !dark" aria-label="切换演示主题">
          <component :is="dark ? Sun : Moon" size="18" />
        </button>
      </div>
      <div class="workspace">
        <aside>
          <img :src="logo" alt="叩叩" /><MessageCircle
            fill="currentColor"
          /><Users /><Compass />
        </aside>
        <div class="list">
          <h3>消息</h3>
          <label
            ><Search size="16" /><input
              v-model="query"
              type="search"
              placeholder="搜索会话"
          /></label>
          <button
            v-for="([name, icon, , messages], i) in rooms"
            :key="name"
            v-show="name.includes(query.trim())"
            :aria-label="name"
            :class="{ selected: i === current }"
            @click="show(i)"
          >
            <em>{{ icon }}</em>
            <div>
              {{ name }}<small>{{ messages.at(-1) }}</small>
            </div>
          </button>
          <p v-if="!rooms.some((r) => r[0].includes(query.trim()))">
            未找到会话
          </p>
        </div>
        <article>
          <h3>
            {{ rooms[current][0] }} <small>{{ rooms[current][2] }}</small>
          </h3>
          <div class="log" ref="log" aria-live="polite">
            <div
              v-for="(msg, j) in rooms[current][3]"
              :key="j"
              class="row"
              :class="{ mine: mine(j) }"
            >
              <em>{{
                mine(j)
                  ? "🐼"
                  : j === 2
                    ? "🐶"
                    : current
                      ? rooms[current][1]
                      : "🐱"
              }}</em>
              <div>
                <small
                  v-if="(current === 0 || current === 3) && [0, 2].includes(j)"
                  >{{ j ? "小麦" : "橘子汽水" }}</small
                >
                <div class="bubble">{{ msg }}</div>
              </div>
            </div>
          </div>
          <form @submit.prevent="send">
            <input
              v-model="draft"
              placeholder="在这里试发消息…"
              maxlength="500"
            /><button aria-label="发送" :disabled="!draft.trim()">
              <Send size="19" />
            </button>
          </form>
        </article>
      </div>
    </section>
    <p class="hint">互动演示 · 消息仅在当前页面显示，刷新后清空</p>
    <section id="features">
      <h2>在叩叩，想聊就聊</h2>
      <div class="grid">
        <div v-for="[icon, title, copy] in features" :key="title">
          <component :is="icon" size="32" />
          <h3>{{ title }}</h3>
          <p>{{ copy }}</p>
        </div>
      </div>
    </section>
    <section id="faq">
      <h2>常见问题</h2>
      <details>
        <summary>怎么添加好友？</summary>
        登录叩叩网页版，输入完整用户名或叩叩号发送好友申请。对方接受后就能聊天。
      </details>
      <details>
        <summary>网页能收到新消息提醒吗？</summary>
        保持网页打开，并允许浏览器发送通知，就能收到提醒。
      </details>
      <details>
        <summary>断网时错过的消息怎么办？</summary>
        网络恢复后，客户端会重新连接并补齐消息。
      </details>
    </section>
  </main>
  <footer>叩叩 KnockKnock<a href="#top">返回顶部 ↑</a></footer>
</template>
