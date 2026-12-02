<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  CirclePlay,
  Clapperboard,
  Lightbulb,
  Menu,
  Repeat2,
  Send,
  Sparkles,
  X,
} from 'lucide-vue-next';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const mobileMenuOpen = ref(false);
function showSection(href: string) {
  mobileMenuOpen.value = false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(href.slice(1))?.scrollIntoView({
    behavior: reducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}
const navItems = [
  { label: '产品流程', href: '#workflow' },
  { label: '矩阵分发', href: '#distribution' },
  { label: '数据驱动', href: '#insights' },
];
const steps = [
  {
    title: 'AI 创作视频',
    subtitle: '让产品灵感，成为视频内容',
    description: '从产品素材与创作想法出发，用 AI 辅助生成脚本、画面与视频，开启品牌内容创作。',
    icon: Clapperboard,
    label: '从想法到作品',
  },
  {
    title: '一个视频，发布 5 平台',
    subtitle: '一份内容，触达更多海外用户',
    description: '集中管理海外社媒账号，按平台配置发布文案与排期，让内容有序进入账号矩阵。',
    icon: Send,
    label: '从作品到触达',
  },
  {
    title: '查看内容表现',
    subtitle: '发布之后，效果一目了然',
    description: '集中查看播放、互动与账号表现，对比不同平台和内容，找到值得关注的变化。',
    icon: BarChart3,
    label: '从触达到数据',
  },
  {
    title: '数据反哺下一轮创作',
    subtitle: '把每一次发布，变成创作经验',
    description: '结合内容表现，复盘选题、开头与表达方式，将有效经验带回新一轮视频创作。',
    icon: Repeat2,
    label: '从数据到新灵感',
  },
];
const platforms = [
  { name: 'TikTok', mark: '♪', color: 'tiktok' },
  { name: 'YouTube', mark: '▶', color: 'youtube' },
  { name: 'Instagram', mark: '◎', color: 'instagram' },
  { name: 'Facebook', mark: 'f', color: 'facebook' },
  { name: 'X (Twitter)', mark: '𝕏', color: 'twitter' },
];
</script>

<template>
  <main class="roxy-website">
    <header class="roxy-site-header">
      <RouterLink to="/" class="roxy-site-brand" aria-label="返回 Roxy 平台">
        <img src="/favicon.svg" alt="" />
        <span>
          Roxy
          <span class="brand-studio">Studio</span>
        </span>
      </RouterLink>
      <nav class="roxy-site-nav" aria-label="官网导航">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          @click.prevent="showSection(item.href)"
        >
          {{ item.label }}
        </a>
      </nav>
      <div class="roxy-site-actions">
        <RouterLink to="/auth" class="roxy-login">登录</RouterLink>
        <RouterLink to="/auth?mode=register" class="roxy-register">
          免费试用
          <ArrowUpRight :size="14" />
        </RouterLink>
      </div>
      <button
        type="button"
        class="roxy-mobile-menu"
        :aria-label="mobileMenuOpen ? '关闭菜单' : '打开菜单'"
        :aria-expanded="mobileMenuOpen"
        aria-controls="roxy-mobile-nav"
        @click="mobileMenuOpen = !mobileMenuOpen"
      >
        <X v-if="mobileMenuOpen" :size="20" />
        <Menu v-else :size="20" />
      </button>
      <nav v-if="mobileMenuOpen" id="roxy-mobile-nav" class="roxy-mobile-nav" aria-label="移动端官网导航">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          @click.prevent="showSection(item.href)"
        >
          {{ item.label }}
        </a>
        <RouterLink to="/auth" @click="mobileMenuOpen = false">登录</RouterLink>
        <RouterLink to="/auth?mode=register" @click="mobileMenuOpen = false">免费试用</RouterLink>
      </nav>
    </header>

    <section class="roxy-hero" aria-labelledby="hero-title">
      <div class="roxy-hero-eyebrow">
        <Sparkles :size="14" />
        AI CONTENT · GLOBAL REACH
      </div>
      <h1 id="hero-title">
        内容创作与
        <span>矩阵分发</span>
      </h1>
      <h2>RoxyStudio — AI 视频创作与海外社媒账号矩阵运营平台</h2>
      <p class="roxy-hero-description">
        面向希望通过视频内容触达海外消费者的企业和个人，
        <br class="desktop-break" />
        从 AI 内容创作、多账号管理到社媒发布、数据分析，一站式助力流量获取、品牌认知与销售转化。
      </p>
      <div class="roxy-hero-buttons">
        <RouterLink to="/auth?mode=register" class="roxy-trial-button">
          <Sparkles :size="16" />
          免费试用
          <ArrowUpRight :size="16" />
        </RouterLink>
      </div>
    </section>

    <section id="workflow" class="roxy-workflow" aria-labelledby="workflow-title">
      <div class="roxy-workflow-heading">
        <div>
          <span class="section-eyebrow">THE CONTENT GROWTH LOOP</span>
          <h2 id="workflow-title">不止发布，更让下一条内容有方向。</h2>
        </div>
        <span class="workflow-summary">
          <Repeat2 :size="14" />
          创作 · 分发 · 洞察 · 再创作
        </span>
      </div>

      <ol class="roxy-workflow-grid">
        <li
          v-for="(step, index) in steps"
          :id="index === 1 ? 'distribution' : index === 3 ? 'insights' : undefined"
          :key="step.title"
          class="roxy-workflow-step"
          :class="`step-${index + 1}`"
        >
          <div class="step-topline">
            <span class="step-icon"><component :is="step.icon" :size="20" /></span>
            <span class="step-number">0{{ index + 1 }}</span>
          </div>
          <h3>{{ step.title }}</h3>
          <p class="step-subtitle">{{ step.subtitle }}</p>

          <div v-if="index === 0" class="step-visual creation-visual" aria-label="AI 视频创作示意">
            <div class="creation-prompt">
              <Sparkles :size="12" />
              为我的新品，创作一条视频
            </div>
            <div class="video-composition">
              <div class="script-sheet">
                <span>AI SCRIPT</span>
                <i />
                <i />
                <i />
                <small>
                  <Check :size="11" />
                  创意脚本
                </small>
              </div>
              <div class="video-preview">
                <img src="/images/creation-covers/cover-2.jpg" alt="" />
                <span class="video-ai-badge">AI VIDEO</span>
                <CirclePlay :size="30" class="video-play" />
                <span class="video-caption">让好产品，被看见。</span>
              </div>
              <span class="creation-spark"><Sparkles :size="16" /></span>
            </div>
            <span class="visual-footnote">产品素材 → 创意脚本 → 视频内容</span>
          </div>

          <div v-else-if="index === 1" class="step-visual distribution-visual" aria-label="五平台分发示意">
            <div class="distribution-source">
              <Clapperboard :size="13" />
              1 条视频
              <span>5 个平台</span>
            </div>
            <div class="platform-list">
              <div v-for="platform in platforms" :key="platform.name" class="platform-row">
                <span class="platform-mark" :class="platform.color">{{ platform.mark }}</span>
                <span>{{ platform.name }}</span>
                <span class="platform-status">
                  <Check :size="11" />
                  排期发布
                </span>
              </div>
            </div>
          </div>

          <div
            v-else-if="index === 2"
            class="step-visual analytics-visual"
            aria-label="内容表现看板，示例数据"
          >
            <div class="visual-title">
              内容表现
              <span>示例数据</span>
            </div>
            <div class="metric-pair">
              <div>
                <small>播放量</small>
                <strong>24.8k</strong>
              </div>
              <div>
                <small>互动量</small>
                <strong>1.2k</strong>
              </div>
            </div>
            <div class="mini-chart" aria-hidden="true">
              <span
                v-for="(height, bar) in [25, 40, 33, 57, 48, 72, 65, 86, 77, 100]"
                :key="bar"
                :style="{ height: `${height}%` }"
              />
            </div>
            <div class="chart-axis">
              <span>近 7 天</span>
              <span>播放与互动趋势</span>
            </div>
            <span class="visual-footnote">
              <BarChart3 :size="12" />
              多平台表现，集中查看
            </span>
          </div>

          <div v-else class="step-visual insight-visual" aria-label="数据指导下一轮创作示意">
            <div class="visual-title">
              <Lightbulb :size="14" />
              从数据中，发现下一步
            </div>
            <div class="insight-item">
              <span>01</span>
              <div>
                <b>找到有效选题</b>
                <small>对比不同主题的内容表现</small>
              </div>
            </div>
            <div class="insight-item">
              <span>02</span>
              <div>
                <b>优化开头与表达</b>
                <small>把高互动内容的经验留下来</small>
              </div>
            </div>
            <div class="next-creation">
              <Sparkles :size="13" />
              开启新一轮创作
              <ArrowUpRight :size="14" />
            </div>
          </div>

          <p class="step-description">{{ step.description }}</p>
          <div class="step-label">
            {{ step.label }}
            <ArrowRight :size="13" />
          </div>
          <span v-if="index < steps.length - 1" class="step-connector" aria-hidden="true">
            <ChevronRight :size="15" />
          </span>
        </li>
      </ol>

      <div class="roxy-feedback-loop">
        <div class="loop-line" aria-hidden="true" />
        <span>
          <Repeat2 :size="16" />
          <b>数据回到创作，增长形成闭环</b>
          <span class="loop-detail">每一次复盘，都是下一条视频的起点</span>
        </span>
      </div>
    </section>
  </main>
</template>

<style scoped>
.roxy-website {
  --ink: #132f53;
  --muted: #6d8099;
  min-height: 100svh;
  overflow-x: clip;
  background:
    radial-gradient(ellipse at 90% 35%, #edf7ff 0%, transparent 45%),
    linear-gradient(180deg, #fff 0%, #f7fbff 100%);
  padding: 20px 32px 32px;
  color: var(--ink);
  font-family: Inter, 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
}
.roxy-website a {
  text-decoration: none;
}
.roxy-website a:focus-visible,
.roxy-website button:focus-visible {
  outline: 3px solid #5c9ff7;
  outline-offset: 5px;
}
.roxy-site-header {
  position: relative;
  z-index: 10;
  display: flex;
  max-width: 1200px;
  min-height: 54px;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin: 0 auto;
  border-bottom: 1px solid #e6edf5;
  padding-bottom: 16px;
}
.roxy-site-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink);
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.7px;
}
.roxy-site-brand img {
  width: 30px;
  height: 30px;
}
.brand-studio {
  font-weight: 500;
}
.roxy-site-nav,
.roxy-site-actions {
  display: flex;
  align-items: center;
  gap: 32px;
}
.roxy-site-nav a,
.roxy-login {
  color: #566b85;
  font-size: 13px;
  transition: color 0.2s;
}
.roxy-site-nav a:hover,
.roxy-login:hover {
  color: #087ded;
}
.roxy-site-actions {
  gap: 22px;
}
.roxy-register,
.roxy-trial-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 9px;
  background: #1488f5;
  padding: 10px 16px;
  color: white;
  font-size: 12px;
  font-weight: 600;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
.roxy-register:hover,
.roxy-trial-button:hover {
  background: #096ed3;
  box-shadow: 0 4px 16px #1288f52b;
}
.roxy-mobile-menu,
.roxy-mobile-nav {
  display: none;
}
.roxy-hero {
  max-width: 1080px;
  margin: 0 auto;
  padding: 35px 0 32px;
  text-align: center;
}
.roxy-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #1488f5;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 2px;
}
.roxy-hero h1 {
  margin: 14px 0 12px;
  font-size: clamp(36px, 4.3vw, 62px);
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1.2;
}
.roxy-hero h1 span {
  margin-left: 0.25em;
  background: linear-gradient(100deg, #2164b5, #168deb);
  background-clip: text;
  color: transparent;
}
.roxy-hero h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
}
.roxy-hero-description {
  max-width: 830px;
  margin: 12px auto 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.9;
}
.roxy-hero-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  margin-top: 22px;
}
.roxy-trial-button {
  min-height: 42px;
  padding: 0 20px;
  background: linear-gradient(110deg, #0d98fb, #4778ed);
  box-shadow: 0 6px 18px #147ff526;
  font-size: 13px;
}
.roxy-workflow {
  max-width: 1200px;
  margin: 0 auto;
  scroll-margin-top: 22px;
}
.roxy-workflow-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 18px;
}
.section-eyebrow {
  color: #8095ae;
  font-size: 9px;
  font-weight: 600;
  letter-spacing: 1.8px;
}
.roxy-workflow-heading h2 {
  margin: 5px 0 0;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.workflow-summary {
  display: flex;
  align-items: center;
  gap: 7px;
  padding-bottom: 2px;
  color: #68819d;
  font-size: 11px;
  white-space: nowrap;
}
.roxy-workflow-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.roxy-workflow-step {
  position: relative;
  min-width: 0;
  border: 1px solid #dfe9f4;
  border-radius: 16px;
  background: #ffffffec;
  padding: 18px;
  box-shadow: 0 7px 24px #214c7412;
  scroll-margin-top: 22px;
}
.step-4 {
  border-color: #bbd7fa;
  background: linear-gradient(160deg, #fff, #f0f7ff);
}
.step-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.step-icon {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border: 1px solid #d5e8fc;
  border-radius: 10px;
  background: #edf6ff;
  color: #1688ee;
}
.step-2 .step-icon {
  background: #edfaf9;
  border-color: #cdeee8;
  color: #119586;
}
.step-3 .step-icon {
  background: #f2f0ff;
  border-color: #e4dffe;
  color: #8364dd;
}
.step-number {
  color: #d3e1f1;
  font-size: 30px;
  font-weight: 700;
  letter-spacing: -1px;
  line-height: 1;
}
.roxy-workflow-step h3 {
  margin: 14px 0 5px;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: -0.6px;
  line-height: 1.5;
}
.step-subtitle {
  margin: 0;
  color: #7990a9;
  font-size: 11px;
}
.step-visual {
  height: 206px;
  margin: 18px 0 14px;
  overflow: hidden;
  border: 1px solid #e9f0f8;
  border-radius: 10px;
  background: #f6f9fd;
  padding: 12px;
}
.creation-visual {
  background: radial-gradient(ellipse at 75% 70%, #dcecff, #f5f9ff 75%);
}
.creation-prompt {
  display: flex;
  align-items: center;
  gap: 6px;
  border: 1px solid #e3edfb;
  border-radius: 6px;
  background: white;
  padding: 8px 6px;
  color: #587592;
  font-size: 9px;
  white-space: nowrap;
}
.creation-prompt svg {
  flex-shrink: 0;
  color: #288dee;
}
.video-composition {
  position: relative;
  display: flex;
  height: 131px;
  align-items: center;
  justify-content: center;
  padding-top: 5px;
}
.script-sheet {
  width: 80px;
  transform: rotate(-9deg) translateX(9px);
  border: 1px solid #dfeafa;
  border-radius: 7px;
  background: white;
  padding: 13px 9px;
  box-shadow: 0 4px 12px #22466c10;
}
.script-sheet > span {
  color: #7a91ad;
  font-size: 7px;
  letter-spacing: 1px;
}
.script-sheet i {
  display: block;
  height: 3px;
  margin-top: 8px;
  border-radius: 3px;
  background: #dfe9f4;
}
.script-sheet i:nth-of-type(2) {
  width: 78%;
}
.script-sheet small {
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: 12px;
  color: #3187cd;
  font-size: 8px;
}
.video-preview {
  position: relative;
  width: 79px;
  height: 118px;
  transform: rotate(6deg);
  overflow: hidden;
  border: 3px solid white;
  border-radius: 9px;
  background: #35546e;
  box-shadow: 0 5px 16px #23476b2b;
}
.video-preview::after {
  position: absolute;
  inset: 40% 0 0;
  background: linear-gradient(transparent, #14283da8);
  content: '';
}
.video-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.video-ai-badge {
  position: absolute;
  z-index: 1;
  top: 6px;
  left: 5px;
  border-radius: 3px;
  background: #ffffffd9;
  padding: 2px 4px;
  color: #2c648b;
  font-size: 6px;
  font-weight: 700;
}
.video-play {
  position: absolute;
  z-index: 1;
  top: 40%;
  left: 30%;
  color: #fff;
}
.video-caption {
  position: absolute;
  z-index: 1;
  right: 0;
  bottom: 10px;
  left: 0;
  color: white;
  font-size: 7px;
  text-align: center;
}
.creation-spark {
  position: absolute;
  right: 8px;
  bottom: 20px;
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border: 1px solid #d7e8ff;
  border-radius: 8px;
  background: white;
  color: #5c91eb;
  transform: rotate(10deg);
}
.visual-footnote {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  color: #8295ad;
  font-size: 9px;
  line-height: 1.6;
}
.distribution-source {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 9px;
  color: #466885;
  font-size: 10px;
}
.distribution-source > span {
  margin-left: auto;
  border-radius: 4px;
  background: #e5f1ff;
  padding: 2px 5px;
  color: #2678ca;
  font-size: 9px;
}
.platform-list {
  display: grid;
  gap: 5px;
}
.platform-row {
  display: flex;
  height: 26px;
  align-items: center;
  gap: 7px;
  border: 1px solid #e9eef6;
  border-radius: 5px;
  background: white;
  padding: 0 6px;
  font-size: 10px;
}
.platform-mark {
  display: grid;
  width: 17px;
  height: 17px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 5px;
  color: white;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}
.tiktok,
.twitter {
  background: #182435;
}
.youtube {
  background: #f24c59;
  font-size: 9px;
}
.instagram {
  background: linear-gradient(35deg, #f4b24d, #dd3e87, #8c57d7);
}
.facebook {
  background: #287af1;
}
.platform-status {
  display: flex;
  align-items: center;
  gap: 2px;
  margin-left: auto;
  color: #32998b;
  font-size: 8px;
  white-space: nowrap;
}
.visual-title {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #486888;
  font-size: 10px;
  font-weight: 600;
}
.visual-title > span {
  margin-left: auto;
  color: #9caabd;
  font-size: 8px;
  font-weight: 400;
}
.metric-pair {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 11px;
}
.metric-pair > div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.metric-pair small {
  color: #8c9eb3;
  font-size: 8px;
}
.metric-pair strong {
  font-size: 22px;
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.6px;
}
.mini-chart {
  display: flex;
  height: 71px;
  align-items: flex-end;
  justify-content: space-between;
  gap: 7px;
  margin-top: 11px;
  border-bottom: 1px solid #e0e9f5;
  background: repeating-linear-gradient(0deg, transparent 0 23px, #e7eef7 23px 24px);
}
.mini-chart > span {
  flex: 1;
  border-radius: 3px 3px 0 0;
  background: linear-gradient(#4a9bf5, #bddcff);
}
.mini-chart > span:nth-last-child(-n + 3) {
  background: linear-gradient(#8d83ed, #cfccfb);
}
.chart-axis {
  display: flex;
  justify-content: space-between;
  margin: 5px 0 8px;
  color: #9aa9bd;
  font-size: 7px;
}
.insight-visual {
  background: linear-gradient(145deg, #f3f7ff, #eef4fd);
}
.insight-visual .visual-title {
  color: #4770a1;
}
.insight-item {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 11px;
  border: 1px solid #e5edf9;
  border-radius: 7px;
  background: #ffffffd9;
  padding: 8px;
}
.insight-item > span {
  display: grid;
  width: 21px;
  height: 21px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 6px;
  background: #edf3ff;
  color: #6385c9;
  font-size: 9px;
}
.insight-item b,
.insight-item small {
  display: block;
}
.insight-item b {
  color: #456185;
  font-size: 10px;
  font-weight: 600;
}
.insight-item small {
  margin-top: 3px;
  color: #96a5ba;
  font-size: 8px;
}
.next-creation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 13px;
  border: 1px solid #d2e1fa;
  border-radius: 6px;
  background: #e5efff;
  padding: 8px 3px;
  color: #3879c8;
  font-size: 10px;
}
.step-description {
  min-height: 63px;
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.9;
}
.step-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  border-top: 1px solid #edf2f8;
  padding-top: 11px;
  color: #4085c9;
  font-size: 10px;
  font-weight: 500;
}
.step-connector {
  position: absolute;
  z-index: 1;
  top: 50%;
  right: -20px;
  display: grid;
  width: 23px;
  height: 23px;
  place-items: center;
  border: 1px solid #dce8f5;
  border-radius: 50%;
  background: #fff;
  color: #8faecf;
}
.roxy-feedback-loop {
  position: relative;
  display: flex;
  min-height: 66px;
  align-items: flex-end;
  justify-content: center;
  margin: 0 32px;
  padding-top: 27px;
}
.loop-line {
  position: absolute;
  inset: 0 0 16px;
  border: 1px dashed #a9cbed;
  border-top: 0;
  border-radius: 0 0 18px 18px;
}
.loop-line::before {
  position: absolute;
  top: -1px;
  left: -4px;
  width: 7px;
  height: 7px;
  transform: rotate(45deg);
  border-top: 1px solid #89b4e2;
  border-left: 1px solid #89b4e2;
  content: '';
}
.loop-line::after {
  position: absolute;
  top: 0;
  right: -3px;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #7caee1;
  content: '';
}
.roxy-feedback-loop > span {
  position: relative;
  display: inline-flex;
  min-height: 34px;
  align-items: center;
  gap: 8px;
  border: 1px solid #dbe9f8;
  border-radius: 20px;
  background: #f4f9ff;
  padding: 7px 18px;
  color: #4e88c7;
  font-size: 11px;
}
.roxy-feedback-loop b {
  font-weight: 500;
}
.loop-detail {
  margin-left: 6px;
  color: #849ab2;
  font-size: 10px;
}
@media (min-width: 1440px) {
  .roxy-hero {
    padding-top: 46px;
    padding-bottom: 42px;
  }
}
@media (max-width: 1100px) {
  .roxy-website {
    padding-right: 24px;
    padding-left: 24px;
  }
  .roxy-workflow-grid {
    gap: 12px;
  }
  .roxy-workflow-step {
    padding: 14px;
  }
  .roxy-workflow-step h3 {
    font-size: 15px;
  }
  .step-visual {
    padding: 10px;
  }
  .step-connector {
    right: -18px;
  }
  .platform-row {
    gap: 4px;
    padding: 0 4px;
    font-size: 9px;
  }
  .platform-status {
    font-size: 7px;
  }
  .creation-prompt {
    font-size: 8px;
  }
  .step-description {
    min-height: 84px;
  }
}
@media (max-width: 900px) {
  .roxy-workflow-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }
  .roxy-workflow-step {
    padding: 20px;
  }
  .roxy-workflow-step h3 {
    font-size: 18px;
  }
  .step-visual {
    max-width: 320px;
    margin-right: auto;
    margin-left: auto;
    padding: 12px 16px;
  }
  .step-description {
    min-height: 42px;
  }
  .step-connector {
    right: -23px;
  }
  .step-2 .step-connector {
    display: none;
  }
  .workflow-summary {
    display: none;
  }
  .creation-prompt,
  .platform-row {
    font-size: 10px;
  }
  .platform-status {
    font-size: 8px;
  }
  .roxy-site-nav {
    gap: 20px;
  }
  .roxy-hero h2 {
    font-size: 15px;
  }
}
@media (max-width: 600px) {
  .roxy-website {
    padding: 14px 20px 24px;
  }
  .roxy-site-header {
    min-height: 46px;
    padding-bottom: 12px;
  }
  .roxy-site-brand {
    font-size: 19px;
  }
  .roxy-site-brand img {
    width: 26px;
    height: 26px;
  }
  .roxy-site-nav,
  .roxy-site-actions {
    display: none;
  }
  .roxy-mobile-menu {
    display: grid;
    width: 34px;
    height: 34px;
    place-items: center;
    border: 1px solid #e0e9f4;
    border-radius: 7px;
    background: white;
    color: #4f6d8b;
  }
  .roxy-mobile-nav {
    position: absolute;
    top: calc(100% + 8px);
    right: 0;
    left: 0;
    display: grid;
    gap: 3px;
    border: 1px solid #dfebf7;
    border-radius: 12px;
    background: white;
    padding: 9px;
    box-shadow: 0 8px 24px #20436415;
  }
  .roxy-mobile-nav a {
    border-radius: 6px;
    padding: 10px;
    color: #4e6c8b;
    font-size: 13px;
  }
  .roxy-mobile-nav a:hover {
    background: #eff6ff;
  }
  .roxy-hero {
    padding: 33px 0 32px;
  }
  .roxy-hero-eyebrow {
    font-size: 8px;
    letter-spacing: 1.4px;
  }
  .roxy-hero h1 {
    margin-top: 16px;
    font-size: clamp(29px, 8vw, 44px);
    letter-spacing: -1.5px;
  }
  .roxy-hero h1 span {
    margin-left: 0.12em;
  }
  .roxy-hero h2 {
    max-width: 340px;
    margin: 0 auto;
    font-size: 14px;
    line-height: 1.8;
  }
  .roxy-hero-description {
    max-width: 360px;
    font-size: 12px;
    line-height: 1.9;
  }
  .desktop-break {
    display: none;
  }
  .roxy-hero-buttons {
    gap: 9px;
    margin-top: 20px;
  }
  .roxy-trial-button {
    gap: 7px;
    padding: 0 13px;
    font-size: 12px;
  }
  .roxy-workflow-heading {
    margin-bottom: 16px;
  }
  .section-eyebrow {
    font-size: 8px;
    letter-spacing: 1.2px;
  }
  .roxy-workflow-heading h2 {
    margin-top: 6px;
    font-size: 18px;
  }
  .roxy-workflow-grid {
    grid-template-columns: 1fr;
    gap: 25px;
  }
  .roxy-workflow-step {
    padding: 20px;
  }
  .step-topline {
    margin-bottom: 2px;
  }
  .step-visual {
    max-width: none;
  }
  .step-description {
    min-height: 0;
    font-size: 12px;
  }
  .step-subtitle {
    font-size: 12px;
  }
  .step-label {
    margin-top: 14px;
  }
  .step-connector,
  .step-2 .step-connector {
    top: auto;
    right: calc(50% - 12px);
    bottom: -25px;
    display: grid;
    transform: rotate(90deg);
  }
  .roxy-feedback-loop {
    min-height: 78px;
    margin: 0 10px;
    padding-top: 20px;
  }
  .roxy-feedback-loop > span {
    flex-wrap: wrap;
    justify-content: center;
    gap: 5px;
    padding: 10px 12px;
    font-size: 11px;
  }
  .loop-detail {
    flex-basis: 100%;
    margin: 0;
    font-size: 9px;
    text-align: center;
  }
}
</style>
