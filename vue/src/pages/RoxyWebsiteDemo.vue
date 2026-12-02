<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Eye,
  Flame,
  Heart,
  Menu,
  Repeat2,
  Send,
  Sparkles,
  UsersRound,
  X,
} from 'lucide-vue-next';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import RoxyProductPreview from '@/components/marketing/RoxyProductPreview.vue';
import RoxyFeatureShowcase from '@/components/marketing/RoxyFeatureShowcase.vue';

const mobileMenuOpen = ref(false);
const heroPlatforms = [
  { name: 'TikTok', mark: '♪' },
  { name: 'Instagram', mark: '◎' },
  { name: 'Facebook', mark: 'f' },
  { name: 'YouTube', mark: '▶' },
  { name: 'X', mark: '𝕏' },
];
const heroAccountGroups = [
  { initial: 'B', name: '品牌主账号' },
  { initial: 'P', name: '产品内容号' },
  { initial: 'R', name: '区域运营号' },
];
const heroMetrics = [
  { value: '2,000', label: '服务品牌与团队', unit: '', suffix: '+', icon: UsersRound },
  { value: '100', label: '累计发布视频', unit: '万', suffix: '+', icon: Send },
  { value: '10', label: '累计内容曝光', unit: '亿', suffix: '+', icon: Eye },
  { value: '8.6', label: '平均内容互动率', unit: '%', suffix: '', icon: Heart },
];
type WorkflowOutcome = {
  label: string;
  before: number;
  after: number;
  prefix: string;
  unit: string;
  calculation: 'reduction' | 'multiple';
  resultLabel: string;
  note: string;
};

function outcomeValue(outcome: WorkflowOutcome, value: number) {
  return `${outcome.prefix}${value}${outcome.unit}`;
}

function outcomeResult(outcome: WorkflowOutcome) {
  if (outcome.calculation === 'multiple') return `${outcome.after / outcome.before}×`;
  return `${Math.round(((outcome.before - outcome.after) / outcome.before) * 100)}%`;
}

const steps = [
  {
    id: 'creation',
    scene: 'viral' as const,
    title: '复刻爆款',
    short: '复刻爆款',
    cta: { label: '一键翻拍爆款', to: '/inspiration' },
    icon: Flame,
    eyebrow: '01 / VIRAL VIDEO REMAKE',
    headline: ['降低创作成本，', '让好创意更快验证。'],
    description: '借鉴 TikTok 爆款结构，减少从零策划的投入，把预算留给创意验证。',
    outcome: {
      label: '单条制作成本',
      before: 500,
      after: 200,
      prefix: '¥',
      unit: '',
      calculation: 'reduction' as const,
      resultLabel: '示例成本减少',
      note: '假设同等交付标准下，单条制作成本从 ¥500 降至 ¥200；仅作测算示例，非实际效果，不保证爆款。',
    },
  },
  {
    id: 'distribution',
    scene: 'distribute' as const,
    title: '一个视频，发布 5 平台',
    short: '矩阵分发',
    cta: { label: '添加社媒账号', to: '/accounts' },
    icon: Send,
    eyebrow: '02 / MULTI-PLATFORM PUBLISHING',
    headline: ['少做重复发布，', '一条视频触达多平台。'],
    description: '一次准备、统一排期，让同一条视频触达多个平台，减少重复操作。',
    outcome: {
      label: '发布提交次数',
      before: 5,
      after: 1,
      prefix: '',
      unit: '次',
      calculation: 'reduction' as const,
      resultLabel: '示例重复提交减少',
      note: '按 1 条视频、5 个平台，5 次单独提交合并为 1 次批量提交测算；不含适配与审核，实际支持以接入服务为准。',
    },
  },
  {
    id: 'analytics',
    scene: 'analytics' as const,
    title: '查看内容表现',
    short: '数据查看',
    cta: { label: '查看内容数据', to: '/analytics?tab=content' },
    icon: BarChart3,
    eyebrow: '03 / CONTENT PERFORMANCE',
    headline: ['少花时间做报表，', '更快看清内容表现。'],
    description: '一处查看播放、互动与账号表现，把整理报表的时间留给运营决策。',
    outcome: {
      label: '每次报表整理用时',
      before: 60,
      after: 10,
      prefix: '',
      unit: '分钟',
      calculation: 'reduction' as const,
      resultLabel: '示例整理用时减少',
      note: '假设同范围报表的整理用时由 60 分钟缩短至 10 分钟，约省 50 分钟；仅作测算示例，非实际效果。',
    },
  },
  {
    id: 'insights',
    scene: 'insights' as const,
    title: '数据反哺下一轮创作',
    short: '复盘再创作',
    cta: { label: '开启数据分析', to: '/analytics?tab=compare&dimension=video' },
    icon: Repeat2,
    eyebrow: '04 / LEARN & CREATE AGAIN',
    headline: ['不再凭感觉试错，', '让下一轮创作有依据。'],
    description: '找到值得复用的主题与表达，用有效内容占比指导下一轮创作。',
    outcome: {
      label: '有效内容占比',
      before: 10,
      after: 20,
      prefix: '',
      unit: '%',
      calculation: 'multiple' as const,
      resultLabel: '示例达标内容数量',
      note: '假设两轮各发布 20 条内容，按同一自定表现标准，达标数由 2 条增至 4 条；仅展示复盘口径，非实际效果或收益承诺。',
    },
  },
];
const navItems = [
  ...[steps[1]!, steps[2]!, steps[3]!, steps[0]!].map((step) => ({
    label: step.id === 'analytics' ? '数据分析' : step.short,
    href: `#${step.id}`,
  })),
  { label: '常见问题', href: '#faq' },
];
const faqs = [
  {
    question: 'RoxyStudio 适合谁使用？',
    answer:
      '适合希望通过视频内容触达海外用户的品牌、跨境商家、内容团队和个人创作者，将内容创作、账号运营与数据复盘放在同一条工作流中。',
  },
  {
    question: '必须从零开始制作内容吗？',
    answer:
      '不必。你可以使用已有产品信息、图片、素材或参考灵感开展创作，也可以在专家模式中逐步确认脚本与分镜。AI 辅助创作的内容仍需由你审核后使用。',
  },
  {
    question: '五个平台都能直接发布吗？',
    answer:
      '本页展示 TikTok、YouTube、Instagram、Facebook 与 X 的矩阵工作流。具体账号授权、内容类型及发布能力以实际接入服务为准，并不代表所有平台均已开放直接发布。',
  },
  {
    question: '数据分析可以保证内容增长吗？',
    answer:
      '数据用于辅助复盘与创作决策，不保证播放量或转化结果。页面中的界面和数字为示意，实际表现取决于内容、受众与平台反馈。',
  },
];

function showSection(href: string) {
  mobileMenuOpen.value = false;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById(href.slice(1))
    ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
}
</script>

<template>
  <main class="roxy-website">
    <header class="roxy-header-wrap">
      <div class="roxy-site-header">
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
      </div>
    </header>

    <section class="roxy-hero" aria-labelledby="hero-title">
      <div class="roxy-hero-copy">
        <div class="roxy-hero-eyebrow">
          <span />
          <Sparkles :size="13" />
          ROXYSTUDIO
        </div>
        <h1 id="hero-title">
          出海增长
          <span>工作台</span>
        </h1>
        <h2>AI 视频创作与海外社媒账号矩阵运营平台</h2>
        <p class="roxy-hero-description">
          面向希望通过视频内容触达海外消费者的企业和个人，助力流量获取、品牌建设与销售转化。
          <br />
          从 AI 内容创作到社媒矩阵发布与数据分析，提供一站式服务。
        </p>
        <div class="roxy-hero-buttons">
          <RouterLink to="/auth?mode=register" class="roxy-trial-button">
            免费试用
            <ArrowUpRight :size="17" />
          </RouterLink>
        </div>
        <span class="hero-audience">为出海企业、品牌团队与个人创作者打造</span>
      </div>

      <div class="hero-showcase" aria-label="矩阵运营数据示意">
        <div class="hero-network">
          <div class="network-orbits" aria-hidden="true">
            <span class="orbit-track orbit-outer" />
            <span class="orbit-track orbit-inner" />
            <span class="orbit-point point-start" />
            <span class="orbit-point point-end" />
          </div>
          <div class="network-accounts" aria-label="账号管理示意">
            <span class="network-label">
              <UsersRound :size="13" />
              连接你的账号
            </span>
            <div v-for="account in heroAccountGroups" :key="account.initial" class="network-node">
              <span class="network-avatar" aria-hidden="true">{{ account.initial }}</span>
              <span>{{ account.name }}</span>
            </div>
          </div>
          <section class="hero-data-panel" aria-labelledby="hero-data-title">
            <div class="data-panel-heading">
              <div class="data-brand">
                <span class="data-brand-mark" aria-hidden="true">R</span>
                <div>
                  <strong>RoxyStudio</strong>
                  <span id="hero-data-title">平台服务概览</span>
                </div>
              </div>
              <span class="data-example-badge">示例数据</span>
            </div>
            <dl class="hero-metrics" aria-describedby="hero-metrics-note">
              <div v-for="metric in heroMetrics" :key="metric.label" class="hero-metric">
                <dt>
                  <span class="metric-icon" aria-hidden="true">
                    <component :is="metric.icon" :size="15" />
                  </span>
                  {{ metric.label }}
                </dt>
                <dd>
                  <span class="metric-value">{{ metric.value }}</span>
                  <span v-if="metric.unit" class="metric-unit">{{ metric.unit }}</span>
                  <sup v-if="metric.suffix">{{ metric.suffix }}</sup>
                </dd>
              </div>
            </dl>
            <p id="hero-metrics-note" class="data-panel-footer">数据仅为展示示例，非平台实际运营统计</p>
          </section>
          <div class="network-platforms" aria-label="多平台分发示意">
            <span class="network-label">
              <Send :size="13" />
              连接全球平台
            </span>
            <div v-for="platform in heroPlatforms" :key="platform.name" class="network-node">
              <span
                class="network-platform-icon"
                :class="`platform-${platform.name.toLowerCase()}`"
                aria-hidden="true"
              >
                {{ platform.mark }}
              </span>
              <span>{{ platform.name }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <RoxyFeatureShowcase />

    <section class="page-transition" aria-label="出海增长完整工作流">
      <span class="transition-line" />
      <p>
        从内容创作到矩阵分发，
        <br />
        <strong>串联出海增长的完整工作流。</strong>
      </p>
      <span class="transition-line" />
    </section>

    <section
      v-for="(step, index) in steps"
      :id="step.id"
      :key="step.id"
      class="roxy-feature-section"
      :class="[`feature-${step.id}`, { 'is-reversed': index % 2 === 1 }]"
      :aria-labelledby="`heading-${step.id}`"
    >
      <div class="feature-inner">
        <div class="feature-copy">
          <span class="feature-eyebrow">
            <component :is="step.icon" :size="15" />
            {{ step.eyebrow }}
          </span>
          <h2 :id="`heading-${step.id}`">
            {{ step.headline[0] }}
            <br />
            <span>{{ step.headline[1] }}</span>
          </h2>
          <p class="feature-description">{{ step.description }}</p>
          <div class="feature-outcomes" :aria-describedby="`outcome-note-${step.id}`">
            <div class="outcome-heading">
              <span>能为你带来什么</span>
              <span class="outcome-example">测算示例 · 非实际效果</span>
            </div>
            <dl class="outcome-metrics">
              <div class="outcome-comparison">
                <dt>{{ step.outcome.label }}</dt>
                <dd>
                  <span class="outcome-before">{{ outcomeValue(step.outcome, step.outcome.before) }}</span>
                  <ArrowRight :size="14" aria-hidden="true" />
                  <span class="outcome-sr-only">变为</span>
                  <strong class="outcome-after">{{ outcomeValue(step.outcome, step.outcome.after) }}</strong>
                </dd>
              </div>
              <div class="outcome-gain">
                <dt>{{ step.outcome.resultLabel }}</dt>
                <dd>{{ outcomeResult(step.outcome) }}</dd>
              </div>
            </dl>
            <details class="outcome-details">
              <summary>
                查看测算口径
                <ChevronDown :size="12" aria-hidden="true" />
              </summary>
              <p :id="`outcome-note-${step.id}`" class="outcome-note">{{ step.outcome.note }}</p>
            </details>
          </div>
          <RouterLink :to="step.cta.to" class="roxy-trial-button feature-cta">
            {{ step.cta.label }}
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>
        </div>
        <div class="feature-demo">
          <div class="demo-backdrop" aria-hidden="true" />
          <RoxyProductPreview :scene="step.scene" />
        </div>
      </div>
    </section>

    <section class="roxy-feedback-loop" aria-labelledby="loop-title">
      <span class="loop-symbol"><Repeat2 :size="23" /></span>
      <div>
        <h2 id="loop-title">数据回到创作，增长形成闭环。</h2>
        <p>每一次发布都有反馈，每一次复盘都能为下一条视频带来方向。</p>
      </div>
      <div class="loop-flow">
        <span v-for="(step, index) in steps" :key="step.id">
          <component :is="step.icon" :size="15" />
          {{ step.short }}
          <ArrowRight v-if="index < steps.length - 1" :size="12" />
        </span>
      </div>
      <RouterLink to="/auth?mode=register" class="roxy-trial-button loop-trial-button">
        立即试用
        <ArrowUpRight :size="16" aria-hidden="true" />
      </RouterLink>
    </section>

    <section id="faq" class="roxy-faq" aria-labelledby="faq-title">
      <div class="faq-heading">
        <span class="section-eyebrow">A FEW THINGS TO KNOW</span>
        <h2 id="faq-title">
          开始之前，
          <br />
          你可能想了解。
        </h2>
        <p>关于产品使用与内容工作流。</p>
      </div>
      <div class="faq-list">
        <details v-for="item in faqs" :key="item.question">
          <summary>
            {{ item.question }}
            <ChevronDown :size="16" />
          </summary>
          <p>{{ item.answer }}</p>
        </details>
      </div>
    </section>
    <footer class="roxy-site-footer">
      <span class="footer-brand">
        Roxy
        <span>Studio</span>
      </span>
      <span>出海增长工作台</span>
      <a href="#faq" @click.prevent="showSection('#faq')">
        常见问题
        <ArrowUpRight :size="12" />
      </a>
    </footer>
  </main>
</template>

<style scoped>
.roxy-website {
  --ink: #132e4c;
  --muted: #7c8da4;
  --blue: #2186ee;
  min-height: 100svh;
  overflow-x: clip;
  background: white;
  color: var(--ink);
  font-family: Inter, 'PingFang SC', 'Microsoft YaHei', system-ui, sans-serif;
}
.roxy-website a {
  text-decoration: none;
}
.roxy-website a:focus-visible,
.roxy-website button:focus-visible,
.roxy-website summary:focus-visible {
  outline: 3px solid #77a9ea;
  outline-offset: 4px;
}
.roxy-header-wrap {
  position: sticky;
  z-index: 30;
  top: 0;
  border-bottom: 1px solid #ecf0f5;
  background: #ffffffed;
  backdrop-filter: blur(18px);
}
.roxy-site-header {
  position: relative;
  display: flex;
  max-width: 1216px;
  height: 72px;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  margin: auto;
  padding: 0 24px;
}
.roxy-site-brand {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 8px;
  color: var(--ink);
  font-size: 22px;
  font-weight: 750;
  letter-spacing: -0.8px;
}
.roxy-site-brand img {
  width: 30px;
  height: 30px;
}
.brand-studio {
  font-weight: 400;
}
.roxy-site-nav {
  display: flex;
  align-items: center;
  gap: 26px;
}
.roxy-site-nav a,
.roxy-login {
  color: #677a93;
  font-size: 12px;
  transition: color 0.2s;
  white-space: nowrap;
}
.roxy-site-nav a:hover,
.roxy-login:hover {
  color: var(--blue);
}
.roxy-site-actions {
  display: flex;
  align-items: center;
  gap: 24px;
}
.roxy-register,
.roxy-trial-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: var(--blue);
  color: white;
  font-size: 12px;
  font-weight: 600;
  transition:
    background 0.2s,
    box-shadow 0.2s;
  white-space: nowrap;
}
.roxy-register {
  padding: 10px 15px;
}
.roxy-register:hover,
.roxy-trial-button:hover {
  background: #0871d5;
  box-shadow: 0 5px 15px #2787ef20;
}
.roxy-mobile-menu,
.roxy-mobile-nav {
  display: none;
}
.roxy-hero {
  position: relative;
  padding: 54px 24px 20px;
  background: radial-gradient(ellipse at 50% 57%, #edf5ff 0%, #fbfdff 57%, #fff 82%);
}
.roxy-hero-copy {
  position: relative;
  max-width: 960px;
  margin: auto;
  text-align: center;
}
.roxy-hero-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #4683cb;
  font-size: 10px;
  font-weight: 650;
  letter-spacing: 1.8px;
}
.roxy-hero-eyebrow > span {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #69a3ed;
  box-shadow: 0 0 0 4px #eaf3ff;
}
.roxy-hero-eyebrow > svg {
  display: none;
}
.roxy-hero h1 {
  margin: 20px 0 18px;
  font-size: clamp(48px, 5.6vw, 76px);
  font-weight: 750;
  letter-spacing: -3px;
  line-height: 1.22;
}
.roxy-hero h1 span {
  background: linear-gradient(105deg, #20589b, #288cfa);
  background-clip: text;
  color: transparent;
}
.roxy-hero h2 {
  margin: 0;
  color: #546b86;
  font-size: 16px;
  font-weight: 500;
}
.roxy-hero-description {
  max-width: 760px;
  margin: 14px auto 0;
  color: #8494a9;
  font-size: 13px;
  line-height: 1.9;
}
.roxy-hero-buttons {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}
.roxy-trial-button {
  min-height: 45px;
  padding: 0 24px;
  box-shadow: 0 7px 18px #2283ec22;
  font-size: 13px;
}
.hero-audience {
  display: block;
  margin-top: 12px;
  color: #9cabbc;
  font-size: 10px;
}
.hero-showcase {
  max-width: 1180px;
  margin: 64px auto 0;
}
.hero-network {
  position: relative;
  display: grid;
  grid-template-columns: minmax(140px, 1fr) minmax(0, 560px) minmax(140px, 1fr);
  align-items: center;
  gap: 42px;
  padding: 34px 14px;
  isolation: isolate;
}
.network-orbits {
  position: absolute;
  z-index: -1;
  inset: 0 3%;
  pointer-events: none;
}
.orbit-track {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 99%;
  height: 70%;
  border: 1px solid #c5dbf2;
  border-radius: 50%;
  transform: translate(-50%, -50%) rotate(-12deg);
}
.orbit-inner {
  width: 88%;
  height: 92%;
  border-color: #dce3f5;
  transform: translate(-50%, -50%) rotate(12deg);
}
.orbit-point {
  position: absolute;
  width: 8px;
  height: 8px;
  border: 2px solid white;
  border-radius: 50%;
  background: #79adeb;
  box-shadow: 0 0 0 5px #eaf2ff;
}
.point-start {
  top: 8%;
  left: 29%;
}
.point-end {
  right: 29%;
  bottom: 8%;
  background: #a997d6;
  box-shadow: 0 0 0 5px #f0edfa;
}
.hero-data-panel {
  position: relative;
  z-index: 1;
  border: 1px solid #fff;
  border-radius: 22px;
  background: linear-gradient(140deg, #fffffffa, #f7fbfffa);
  padding: 24px;
  box-shadow:
    0 24px 65px #375f8d14,
    0 2px 8px #375f8d08;
}
.data-panel-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 18px;
  border-bottom: 1px solid #e7eef6;
}
.data-brand {
  display: flex;
  align-items: center;
  gap: 10px;
}
.data-brand-mark {
  display: grid;
  width: 36px;
  height: 36px;
  place-items: center;
  border-radius: 11px;
  background: linear-gradient(145deg, #2d91f1, #2360c2);
  color: white;
  font-size: 22px;
  font-weight: 750;
  font-style: italic;
}
.data-brand strong {
  display: block;
  color: #274665;
  font-size: 14px;
  letter-spacing: -0.3px;
}
.data-brand div > span {
  display: block;
  margin-top: 3px;
  color: #8b9db2;
  font-size: 9px;
}
.data-example-badge {
  border: 1px solid #e3ebf4;
  border-radius: 5px;
  padding: 4px 7px;
  color: #859cb7;
  font-size: 9px;
}
.hero-metrics {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0;
  margin: 7px 0 0;
}
.hero-metric {
  display: flex;
  flex-direction: column-reverse;
  align-items: flex-start;
  justify-content: center;
  gap: 13px;
  min-width: 0;
  padding: 28px 12px;
}
.hero-metric:nth-child(odd) {
  border-right: 1px solid #e9eff6;
}
.hero-metric:nth-child(-n + 2) {
  border-bottom: 1px solid #e9eff6;
}
.hero-metric:nth-child(even) {
  padding-left: 27px;
}
.metric-icon {
  display: grid;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  place-items: center;
  border-radius: 10px;
  background: #eaf3ff;
  color: #4782c3;
}
.hero-metric:nth-child(2) .metric-icon {
  background: #e9f5f1;
  color: #5d9784;
}
.hero-metric:nth-child(3) .metric-icon {
  background: #f0edfa;
  color: #8b78b5;
}
.hero-metric:nth-child(4) .metric-icon {
  background: #fff1e8;
  color: #c49169;
}
.hero-metric dt {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #657d98;
  font-size: 10px;
}
.hero-metric dd {
  margin: 0;
  color: #1658a5;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 700;
  font-variant-numeric: lining-nums tabular-nums;
  letter-spacing: -1px;
  line-height: 1.1;
  white-space: nowrap;
}
.metric-unit {
  margin-left: 3px;
  font-size: 0.65em;
  font-weight: 750;
  letter-spacing: 0;
}
.hero-metric dd sup {
  position: relative;
  top: -0.45em;
  margin-left: 3px;
  font-size: 0.43em;
  vertical-align: baseline;
  letter-spacing: 0;
}
.data-panel-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin: 5px 0 0;
  border-top: 1px solid #e7eef6;
  padding-top: 15px;
  color: #8c9eb3;
  font-size: 9px;
}
.data-panel-footer > span {
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #afc7e5;
}
.network-accounts,
.network-platforms {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 19px;
}
.network-platforms {
  gap: 12px;
}
.network-node {
  display: inline-flex;
  min-width: 130px;
  align-items: center;
  gap: 10px;
  border: 1px solid #ffffff;
  border-radius: 14px;
  background: #fffffff2;
  padding: 10px 14px 10px 10px;
  box-shadow: 0 8px 24px #3c638f0e;
  color: #64809f;
  font-size: 11px;
  white-space: nowrap;
}
.network-accounts .network-node:nth-of-type(1) {
  transform: translateX(18px) rotate(-5deg);
}
.network-accounts .network-node:nth-of-type(2) {
  transform: translateX(-14px) rotate(2deg);
}
.network-accounts .network-node:nth-of-type(3) {
  transform: translateX(12px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(1) {
  transform: translateX(-14px) rotate(4deg);
}
.network-platforms .network-node:nth-of-type(2) {
  transform: translateX(12px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(3) {
  transform: translateX(-8px) rotate(3deg);
}
.network-platforms .network-node:nth-of-type(4) {
  transform: translateX(14px) rotate(-3deg);
}
.network-platforms .network-node:nth-of-type(5) {
  transform: translateX(-10px) rotate(2deg);
}
.network-avatar,
.network-platform-icon {
  display: grid;
  width: 30px;
  height: 30px;
  flex-shrink: 0;
  place-items: center;
  border-radius: 9px;
  background: #deebff;
  color: #5182bd;
  font-size: 13px;
  font-weight: 650;
}
.network-accounts .network-node:nth-of-type(2) .network-avatar {
  background: #e8e2fa;
  color: #8b76b5;
}
.network-accounts .network-node:nth-of-type(3) .network-avatar {
  background: #def3ed;
  color: #5b9884;
}
.network-platform-icon {
  background: #132338;
  color: white;
  font-size: 19px;
}
.network-platform-icon.platform-instagram {
  background: linear-gradient(135deg, #7d4dd3, #d64b89, #efae5a);
}
.network-platform-icon.platform-facebook {
  background: #2479ea;
}
.network-platform-icon.platform-youtube {
  background: #f03c3c;
  font-size: 15px;
}
.network-platform-icon.platform-x {
  background: #111827;
}
.network-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 1px;
  color: #8da2bb;
  font-size: 10px;
}
.page-transition {
  display: flex;
  max-width: 880px;
  align-items: center;
  justify-content: center;
  gap: 28px;
  margin: auto;
  padding: 58px 24px;
  text-align: center;
}
.page-transition p {
  flex-shrink: 0;
  margin: 0;
  color: #a3b0c0;
  font-size: 13px;
  line-height: 2;
}
.page-transition strong {
  color: #6e839c;
  font-size: 16px;
  font-weight: 500;
}
.transition-line {
  width: 140px;
  height: 1px;
  background: linear-gradient(90deg, transparent, #e2eaf3);
}
.transition-line:last-child {
  transform: rotate(180deg);
}
.roxy-feature-section {
  --outcome-color: #2367b2;
  --outcome-border: #dfebfa;
  --outcome-background: #f3f8ff;
  position: relative;
  padding: 86px 24px;
  scroll-margin-top: 70px;
}
.roxy-feature-section:nth-of-type(even) {
  background: #f8fbff;
}
.feature-inner {
  display: grid;
  max-width: 1280px;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.4fr);
  align-items: center;
  gap: 64px;
  margin: auto;
}
.is-reversed .feature-inner {
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr);
}
.is-reversed .feature-copy {
  order: 2;
}
.feature-copy {
  min-width: 0;
}
.feature-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #6598d6;
  font-size: 9px;
  font-weight: 650;
  letter-spacing: 1.25px;
}
.feature-distribution .feature-eyebrow {
  color: #56a395;
}
.feature-distribution {
  --outcome-color: #237b6d;
  --outcome-border: #d9ede6;
  --outcome-background: #f1faf6;
}
.feature-analytics .feature-eyebrow {
  color: #8c8bca;
}
.feature-analytics {
  --outcome-color: #7063b0;
  --outcome-border: #e6e1f7;
  --outcome-background: #f7f5fd;
}
.feature-insights .feature-eyebrow {
  color: #6e91c5;
}
.feature-copy h2 {
  margin: 19px 0 17px;
  font-size: clamp(28px, 3vw, 38px);
  font-weight: 650;
  letter-spacing: -1.1px;
  line-height: 1.4;
}
.feature-copy h2 span {
  color: #5a7ca1;
}
.feature-description {
  margin: 0;
  color: #8a9ab0;
  font-size: 12px;
  line-height: 2;
}
.feature-outcomes {
  margin-top: 22px;
  border: 1px solid var(--outcome-border);
  border-radius: 12px;
  background: var(--outcome-background);
  padding: 16px;
}
.outcome-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px 12px;
  color: var(--outcome-color);
  font-size: 11px;
  font-weight: 600;
}
.outcome-example {
  color: #6f8096;
  font-size: 9px;
  font-weight: 400;
}
.outcome-metrics {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 14px;
  margin: 16px 0 0;
}
.outcome-metrics dt {
  color: #657a91;
  font-size: 10px;
  line-height: 1.6;
}
.outcome-metrics dd {
  display: flex;
  min-height: 34px;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 7px;
  margin: 6px 0 0;
  color: var(--outcome-color);
  font-variant-numeric: tabular-nums;
}
.outcome-comparison svg {
  align-self: center;
  flex-shrink: 0;
  color: #8d9db1;
}
.outcome-before {
  color: #74859a;
  font-size: 14px;
}
.outcome-after {
  font-size: 23px;
  font-weight: 700;
  letter-spacing: -0.6px;
}
.outcome-gain {
  border-left: 1px solid var(--outcome-border);
  padding-left: 14px;
}
.outcome-gain dd {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.8px;
}
.outcome-note {
  margin: 9px 0 0;
  color: #708197;
  font-size: 10px;
  line-height: 1.8;
}
.outcome-details {
  margin-top: 12px;
}
.outcome-details summary {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 3px;
  color: #687e97;
  font-size: 10px;
  list-style: none;
  cursor: pointer;
}
.outcome-details summary::-webkit-details-marker {
  display: none;
}
.outcome-details summary:hover {
  color: var(--outcome-color);
}
.outcome-details summary:focus-visible {
  outline: 2px solid var(--outcome-color);
  outline-offset: 4px;
}
.outcome-details[open] summary svg {
  transform: rotate(180deg);
}
.outcome-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.feature-cta {
  margin-top: 28px;
  min-height: 44px;
}
.feature-cta:focus-visible {
  outline: 3px solid #96caff;
  outline-offset: 4px;
}
.feature-demo {
  position: relative;
  min-width: 0;
}
.demo-backdrop {
  position: absolute;
  z-index: 0;
  inset: -24px -22px;
  border: 1px solid #e8f0fb;
  border-radius: 24px;
  background: linear-gradient(145deg, #eef5ffb3, #f4f8ff80);
}
.feature-distribution .demo-backdrop {
  border-color: #e4f2f0;
  background: linear-gradient(145deg, #edf8f6, #f1f7ff90);
}
.feature-analytics .demo-backdrop {
  border-color: #edeafb;
  background: linear-gradient(145deg, #f3f1fc, #f3f7ff80);
}
.feature-insights .demo-backdrop {
  background: linear-gradient(145deg, #eff3ff, #eff8ff80);
}
.feature-demo :deep(.product-preview) {
  position: relative;
  z-index: 1;
}
.roxy-feedback-loop {
  display: flex;
  max-width: 1168px;
  align-items: center;
  gap: 18px;
  margin: 34px auto 0;
  border: 1px solid #e1eaf7;
  border-radius: 16px;
  background: linear-gradient(105deg, #f1f7ff, #fafcff);
  padding: 28px 32px;
}
.loop-symbol {
  display: grid;
  width: 45px;
  height: 45px;
  flex-shrink: 0;
  place-items: center;
  border: 1px solid #d9e8fa;
  border-radius: 12px;
  background: white;
  color: #78a2d1;
}
.roxy-feedback-loop h2 {
  margin: 0;
  font-size: 17px;
  font-weight: 550;
}
.roxy-feedback-loop p {
  margin: 8px 0 0;
  color: #93a5bc;
  font-size: 10px;
}
.loop-flow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-end;
  gap: 8px;
  margin-left: auto;
}
.loop-flow > span {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #8aa3bf;
  font-size: 9px;
  white-space: nowrap;
}
.loop-flow > span > svg:last-child {
  color: #b0c1d5;
}
.loop-trial-button {
  flex-shrink: 0;
}
.roxy-faq {
  display: grid;
  max-width: 1168px;
  grid-template-columns: 0.85fr 1.35fr;
  gap: 78px;
  margin: auto;
  padding: 96px 0;
  scroll-margin-top: 84px;
}
.section-eyebrow {
  color: #90a3ba;
  font-size: 9px;
  letter-spacing: 1.4px;
}
.faq-heading h2 {
  margin: 15px 0;
  font-size: 30px;
  font-weight: 550;
  letter-spacing: -0.7px;
  line-height: 1.5;
}
.faq-heading > p {
  color: #96a6b9;
  font-size: 12px;
}
.faq-list details {
  border-bottom: 1px solid #e8eef5;
}
.faq-list details:first-child {
  border-top: 1px solid #e8eef5;
}
.faq-list summary {
  display: flex;
  min-height: 65px;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  color: #536c87;
  font-size: 12px;
  list-style: none;
  cursor: pointer;
}
.faq-list summary::-webkit-details-marker {
  display: none;
}
.faq-list summary svg {
  flex-shrink: 0;
  color: #91a6be;
  transition: transform 0.2s;
}
.faq-list details[open] summary svg {
  transform: rotate(180deg);
}
.faq-list details > p {
  margin: -2px 25px 20px 0;
  color: #94a3b6;
  font-size: 11px;
  line-height: 1.9;
}
.roxy-site-footer {
  display: flex;
  max-width: 1168px;
  align-items: center;
  gap: 20px;
  margin: auto;
  border-top: 1px solid #edf1f6;
  padding: 24px 0 32px;
}
.footer-brand {
  color: #5b7591;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: -0.5px;
}
.footer-brand > span {
  font-weight: 400;
}
.roxy-site-footer > span:nth-child(2) {
  color: #a6b2c1;
  font-size: 10px;
}
.roxy-site-footer > a {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: auto;
  color: #8b9fb8;
  font-size: 10px;
}
@media (max-width: 1200px) {
  .feature-inner {
    gap: 40px;
  }
  .roxy-feedback-loop,
  .roxy-faq,
  .roxy-site-footer {
    margin-right: 32px;
    margin-left: 32px;
  }
  .loop-flow {
    max-width: 190px;
  }
}
@media (max-width: 1000px) {
  .roxy-site-nav {
    gap: 15px;
  }
  .roxy-site-nav a {
    font-size: 10px;
  }
  .roxy-site-actions {
    gap: 14px;
  }
  .roxy-site-header {
    gap: 16px;
  }
  .feature-inner,
  .is-reversed .feature-inner {
    gap: 28px;
    grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.35fr);
  }
  .feature-copy h2 {
    font-size: 30px;
  }
  .feature-demo :deep(.creation-layout) {
    grid-template-columns: 1fr;
  }
  .feature-demo :deep(.creative-brief) {
    display: none;
  }
  .feature-demo :deep(.publish-layout) {
    grid-template-columns: 1fr;
  }
  .feature-demo :deep(.publish-video) {
    display: none;
  }
  .demo-backdrop {
    inset: -16px -12px;
  }
  .feature-demo :deep(.preview-content) {
    padding: 18px;
  }
  .roxy-faq {
    gap: 42px;
  }
}
@media (max-width: 760px) {
  .roxy-site-nav,
  .roxy-site-actions {
    display: none;
  }
  .roxy-site-header {
    height: 64px;
    padding: 0 20px;
  }
  .roxy-site-brand {
    font-size: 20px;
  }
  .roxy-site-brand img {
    width: 27px;
    height: 27px;
  }
  .roxy-mobile-menu {
    display: grid;
    width: 36px;
    height: 36px;
    place-items: center;
    border: 1px solid #e2eaf5;
    border-radius: 8px;
    background: white;
    color: #7086a1;
  }
  .roxy-mobile-nav {
    position: absolute;
    top: 69px;
    right: 14px;
    left: 14px;
    display: grid;
    gap: 3px;
    border: 1px solid #e0eaf5;
    border-radius: 12px;
    background: white;
    padding: 9px;
    box-shadow: 0 10px 30px #21476915;
  }
  .roxy-mobile-nav a {
    border-radius: 6px;
    padding: 11px;
    color: #5a7592;
    font-size: 12px;
  }
  .roxy-mobile-nav a:hover {
    background: #f2f7ff;
  }
  .roxy-hero {
    padding: 44px 20px 0;
  }
  .roxy-hero h1 {
    font-size: 49px;
    letter-spacing: -2px;
  }
  .roxy-hero h2 {
    font-size: 13px;
  }
  .roxy-hero-description {
    font-size: 11px;
  }
  .hero-showcase {
    margin-top: 46px;
  }
  .hero-network {
    grid-template-columns: minmax(110px, 1fr) minmax(0, 430px) minmax(110px, 1fr);
    gap: 15px;
    padding: 28px 0;
  }
  .hero-data-panel {
    border-radius: 18px;
    padding: 16px;
  }
  .hero-metric {
    gap: 10px;
    padding: 22px 6px;
  }
  .hero-metric:nth-child(even) {
    padding-left: 12px;
  }
  .metric-icon {
    width: 24px;
    height: 24px;
    flex-basis: 24px;
    border-radius: 7px;
  }
  .metric-icon svg {
    width: 13px;
  }
  .hero-metric dd {
    font-size: 27px;
  }
  .hero-metric dt {
    gap: 6px;
  }
  .network-node {
    min-width: 108px;
    gap: 6px;
    padding: 8px;
    font-size: 9px;
  }
  .network-avatar,
  .network-platform-icon {
    width: 26px;
    height: 26px;
    font-size: 13px;
  }
  .network-accounts .network-node:nth-of-type(n),
  .network-platforms .network-node:nth-of-type(n) {
    transform: rotate(-3deg);
  }
  .network-platforms .network-node:nth-of-type(2) {
    transform: rotate(3deg);
  }
  .network-label {
    font-size: 8px;
  }
  .data-brand {
    gap: 7px;
  }
  .data-brand strong {
    font-size: 12px;
  }
  .data-brand-mark {
    width: 30px;
    height: 30px;
    font-size: 18px;
  }
  .page-transition {
    gap: 18px;
    padding: 64px 20px 38px;
  }
  .page-transition p {
    font-size: 11px;
  }
  .page-transition strong {
    font-size: 14px;
  }
  .transition-line {
    width: 60px;
  }
  .roxy-feature-section {
    padding: 54px 24px;
    scroll-margin-top: 64px;
  }
  .feature-inner,
  .is-reversed .feature-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  .is-reversed .feature-copy {
    order: 0;
  }
  .feature-copy h2 {
    font-size: 33px;
  }
  .feature-description {
    max-width: 520px;
  }
  .feature-demo {
    max-width: 760px;
    width: 100%;
    margin: auto;
  }
  .feature-demo :deep(.creative-brief) {
    display: flex;
  }
  .feature-demo :deep(.creation-layout) {
    grid-template-columns: 0.95fr 1.2fr;
  }
  .feature-demo :deep(.publish-video) {
    display: block;
  }
  .feature-demo :deep(.publish-layout) {
    grid-template-columns: 0.65fr 1.35fr;
  }
  .roxy-feedback-loop {
    flex-wrap: wrap;
    gap: 13px;
    margin: 24px 20px 0;
    padding: 22px;
  }
  .roxy-feedback-loop h2 {
    font-size: 14px;
  }
  .roxy-feedback-loop p {
    max-width: 230px;
    font-size: 9px;
    line-height: 1.8;
  }
  .loop-symbol {
    width: 38px;
    height: 38px;
  }
  .loop-flow {
    max-width: none;
    justify-content: flex-start;
    margin: 5px 0 0;
  }
  .loop-trial-button {
    width: 100%;
    margin-top: 5px;
  }
  .roxy-faq {
    grid-template-columns: 1fr;
    gap: 20px;
    margin: 0 24px;
    padding: 62px 0;
  }
  .faq-heading h2 {
    font-size: 28px;
  }
  .faq-heading h2 br {
    display: none;
  }
  .roxy-site-footer {
    margin: 0 24px;
  }
}
@media (max-width: 600px) {
  .roxy-hero-eyebrow {
    font-size: 8px;
    letter-spacing: 1.6px;
  }
  .hero-audience {
    font-size: 9px;
  }
  .roxy-hero h1 {
    font-size: clamp(32px, 8.3vw, 49px);
    letter-spacing: -1.5px;
  }
  .hero-network {
    grid-template-columns: 1fr 1fr;
    gap: 23px 12px;
    padding: 20px 0;
  }
  .network-orbits {
    inset: 0 -10px;
  }
  .orbit-track {
    width: 100%;
    height: 94%;
    transform: translate(-50%, -50%) rotate(-8deg);
  }
  .orbit-inner {
    width: 87%;
    height: 102%;
    transform: translate(-50%, -50%) rotate(8deg);
  }
  .hero-data-panel {
    grid-column: 1 / -1;
    grid-row: 1;
  }
  .hero-metric dd {
    font-size: 30px;
  }
  .network-accounts,
  .network-platforms {
    gap: 8px;
  }
  .network-node {
    min-width: 126px;
    padding: 7px 9px;
  }
  .network-label {
    margin-bottom: 4px;
  }
  .network-accounts .network-node:nth-of-type(n),
  .network-platforms .network-node:nth-of-type(n) {
    transform: none;
  }
  .network-platforms .network-node:nth-of-type(2) {
    transform: none;
  }
  .feature-demo :deep(.creative-brief) {
    display: grid;
  }
  .feature-demo :deep(.creation-layout),
  .feature-demo :deep(.publish-layout) {
    grid-template-columns: 1fr;
  }
  .feature-demo :deep(.publish-video) {
    display: grid;
  }
  .feature-demo :deep(.preview-content) {
    padding: 14px;
  }
  .feature-eyebrow {
    font-size: 8px;
  }
  .roxy-feature-section {
    padding-right: 20px;
    padding-left: 20px;
  }
  .feature-copy h2 {
    font-size: 30px;
  }
  .feature-description {
    font-size: 11px;
  }
  .roxy-feedback-loop {
    padding: 20px 16px;
  }
  .roxy-feedback-loop h2 {
    font-size: 13px;
  }
  .loop-flow {
    gap: 5px;
  }
  .loop-flow > span {
    gap: 4px;
    font-size: 8px;
  }
  .loop-flow > span > svg {
    width: 12px;
  }
  .roxy-site-footer {
    gap: 12px;
  }
  .roxy-site-footer > span:nth-child(2) {
    font-size: 8px;
  }
}
@media (max-width: 420px) {
  .outcome-metrics {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .outcome-gain {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    border-top: 1px solid var(--outcome-border);
    border-left: 0;
    padding-top: 12px;
    padding-left: 0;
  }
  .outcome-gain dd {
    min-height: 0;
    margin: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
  }
}
</style>
