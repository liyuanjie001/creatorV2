<script setup lang="ts">
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Eye,
  Flame,
  Heart,
  Menu,
  Send,
  UsersRound,
  X,
} from 'lucide-vue-next';
import { ref } from 'vue';
import { RouterLink } from 'vue-router';
import RoxyProductPreview from '@/components/marketing/RoxyProductPreview.vue';
import RoxyFeatureShowcase from '@/components/marketing/RoxyFeatureShowcase.vue';
import RoxyTestimonials from '@/components/marketing/RoxyTestimonials.vue';
import {
  originalAudiences as audiences,
  originalWebsiteFaqs as websiteFaqs,
} from '@/data/roxyWebsiteOriginal';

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
const steps = [
  {
    id: 'creation',
    scene: 'viral' as const,
    title: 'AI 内容创作',
    short: 'AI 内容创作',
    cta: { label: '从爆款开始创作', to: '/inspiration' },
    icon: Flame,
    headline: ['更快出内容，', 'AI 批量生成，缩短内容创作周期'],
    description: '参考热门内容结构，结合产品卖点，用 AI 批量生成视频与图文，让创意更快变成可发布的营销素材。',
    benefits: ['批量生成视频与图文', '减少重复内容制作'],
  },
  {
    id: 'distribution',
    scene: 'accounts' as const,
    title: '多平台矩阵分发',
    short: '矩阵分发',
    cta: { label: '添加社媒账号', to: '/accounts' },
    icon: Send,
    headline: ['更易管账号，', '一个后台统筹多平台账号矩阵'],
    description:
      '一个后台统筹 TikTok、YouTube、Instagram、Facebook 和 X 的账号与发布任务，减少平台切换和协作成本，规模化分发优质内容。',
    benefits: ['统一管理多平台矩阵', '规模化发布扩大覆盖'],
  },
  {
    id: 'analytics',
    scene: 'distribute' as const,
    title: '多平台矩阵发布',
    short: '矩阵发布',
    cta: { label: '开始矩阵发布', to: '/tasks' },
    icon: Send,
    headline: ['更高分发效率，', '一个产品，铺开五大社媒声量'],
    description: '放大优质内容覆盖面。',
    benefits: ['一份内容分发五大平台', '按目标市场安排发布'],
  },
  {
    id: 'insights',
    scene: 'analytics' as const,
    title: '内容数据分析',
    short: '数据复盘',
    cta: { label: '查看内容数据', to: '/analytics?tab=content' },
    icon: BarChart3,
    headline: ['更准做优化，', '用数据看清效果', '让每轮运营可复盘、可迭代'],
    description: '',
    benefits: ['多平台数据集中查看', '看清曝光与互动表现'],
  },
];
const navItems = [
  { label: '首页', href: '#home' },
  { label: '应用场景' },
  { label: '产品功能' },
  { label: '资源' },
  { label: '价格套餐' },
  { label: '帮助中心' },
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
          <template v-for="item in navItems" :key="item.label">
            <a v-if="item.href" :href="item.href" @click.prevent="showSection(item.href)">
              {{ item.label }}
            </a>
            <span v-else class="nav-label">{{ item.label }}</span>
          </template>
        </nav>
        <div class="roxy-site-actions">
          <RouterLink to="/auth" class="roxy-login">登录</RouterLink>
          <RouterLink to="/auth?mode=register" class="roxy-register">
            立即免费体验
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
          <template v-for="item in navItems" :key="item.label">
            <a v-if="item.href" :href="item.href" @click.prevent="showSection(item.href)">
              {{ item.label }}
            </a>
            <span v-else class="nav-label">{{ item.label }}</span>
          </template>
          <RouterLink to="/auth" @click="mobileMenuOpen = false">登录</RouterLink>
          <RouterLink to="/auth?mode=register" @click="mobileMenuOpen = false">立即免费体验</RouterLink>
        </nav>
      </div>
    </header>

    <section id="home" class="roxy-hero" aria-labelledby="hero-title">
      <div class="roxy-hero-copy">
        <h1 id="hero-title">
          AI 驱动的一站式
          <span>海外社媒营销平台</span>
        </h1>
        <h2>用 AI，让出海社媒增长更简单</h2>
        <p class="roxy-hero-description">
          面向全球企业与品牌出海团队，整合 AI 内容创作、社媒矩阵管理、多平台运营及数据分析，
          <br class="desktop-break" />
          帮助企业高效拓展海外社媒营销，实现品牌曝光、流量增长与业务转化。
        </p>
        <div class="roxy-hero-buttons">
          <RouterLink to="/auth?mode=register" class="roxy-trial-button">
            立即免费体验
            <ArrowUpRight :size="17" />
          </RouterLink>
          <a
            href="#product-showcase"
            class="hero-demo-button"
            @click.prevent="showSection('#product-showcase')"
          >
            查看产品演示
            <ArrowRight :size="16" />
          </a>
        </div>
        <span class="hero-audience">更快出内容 · 更易管账号 · 更高分发效率 · 更准做优化</span>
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

    <section class="product-demo-section" aria-labelledby="product-demo-title">
      <div class="product-demo-heading">
        <h2 id="product-demo-title">亲手体验，一站式海外社媒营销</h2>
      </div>
      <RoxyFeatureShowcase />
    </section>

    <section class="workflow-section" aria-labelledby="workflow-title">
      <header class="page-transition">
        <h2 id="workflow-title">
          从内容生产到运营复盘，串联
          <span>增长全流程</span>
        </h2>
      </header>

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
            <h2 :id="`heading-${step.id}`">
              {{ step.headline[0] }}
              <br />
              <span v-if="step.headline[2]" class="feature-headline-row">
                <span class="feature-headline-main">{{ step.headline[1] }}</span>
                <span class="feature-headline-summary">{{ step.headline[2] }}</span>
              </span>
              <span v-else>{{ step.headline[1] }}</span>
            </h2>
            <p v-if="step.description" class="feature-description">{{ step.description }}</p>
            <ul class="feature-benefits" aria-label="产品价值">
              <li v-for="benefit in step.benefits" :key="benefit">
                <Check :size="14" aria-hidden="true" />
                {{ benefit }}
              </li>
            </ul>
            <RouterLink :to="step.cta.to" class="roxy-trial-button feature-cta">
              {{ step.cta.label }}
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>
          </div>
          <div class="feature-demo">
            <div class="demo-backdrop" aria-hidden="true" />
            <RoxyProductPreview
              workflow
              :scene="step.scene"
              :efficiency-comparison="step.id === 'creation'"
              :exposure-trend="step.id === 'analytics'"
            />
          </div>
        </div>
      </section>
    </section>

    <RoxyTestimonials />

    <section id="audiences" class="audience-section" aria-labelledby="audience-title">
      <div class="audience-heading">
        <h2 id="audience-title">为全球企业与品牌出海团队打造</h2>
        <p>无论拓展新的海外市场，还是协同运营多个品牌，RoxyStudio 都能让内容、账号与数据协同运转。</p>
      </div>
      <div class="audience-grid">
        <article v-for="audience in audiences" :key="audience.title" class="audience-card">
          <img
            class="audience-photo"
            :src="`/images/roxy-audiences/${audience.image}`"
            :alt="audience.imageAlt"
            width="960"
            height="640"
            loading="lazy"
            decoding="async"
          />
          <div class="audience-content">
            <h3>{{ audience.title }}</h3>
            <p>{{ audience.description }}</p>
            <span class="audience-tag">{{ audience.tag }}</span>
          </div>
        </article>
      </div>
    </section>

    <section id="faq" class="roxy-faq" aria-labelledby="faq-title">
      <div class="faq-heading">
        <h2 id="faq-title">
          开始之前，
          <br />
          你可能想了解
        </h2>
        <p>关于产品、使用方式与内容工作流。</p>
        <RouterLink to="/me?section=help" class="faq-help-link">
          前往帮助中心
          <ArrowUpRight :size="16" />
        </RouterLink>
      </div>
      <div class="faq-list">
        <details v-for="(item, index) in websiteFaqs" :key="item.question" name="roxy-faq">
          <summary>
            <span class="faq-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span>{{ item.question }}</span>
            <ChevronDown :size="16" aria-hidden="true" />
          </summary>
          <div class="faq-answer">
            <p>{{ item.answer }}</p>
            <RouterLink v-if="item.link" :to="item.link.to">
              {{ item.link.label }}
              <ArrowRight :size="14" />
            </RouterLink>
          </div>
        </details>
      </div>
    </section>

    <section class="roxy-bottom-cta" aria-labelledby="cta-title">
      <div class="cta-orbit" aria-hidden="true" />
      <div class="cta-content">
        <h2 id="cta-title">用 AI，让出海社媒增长更简单</h2>
        <p>
          更快创作内容，更轻松管理账号，更高效触达海外用户。
          <br class="desktop-break" />
          从品牌曝光、流量增长到业务转化，让每轮营销持续迭代。
        </p>
        <RouterLink to="/auth?mode=register" class="roxy-trial-button cta-white-button">
          立即免费体验
          <ArrowUpRight :size="18" />
        </RouterLink>
        <span class="cta-note">AI 内容创作 · 社媒矩阵管理 · 多平台运营 · 数据分析</span>
      </div>
    </section>
    <footer class="roxy-site-footer">
      <span class="footer-brand">
        Roxy
        <span>Studio</span>
      </span>
      <span>海外社媒营销平台</span>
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
.roxy-site-nav .nav-label,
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
.roxy-hero h1 {
  margin: 0 0 18px;
  font-size: clamp(36px, 4.6vw, 62px);
  font-weight: 750;
  letter-spacing: -3px;
  line-height: 1.22;
}
.roxy-hero h1 span {
  display: block;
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
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
.hero-demo-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 45px;
  padding: 0 24px;
  border: 1px solid #dce7f4;
  border-radius: 8px;
  background: #ffffffb3;
  color: #315d8f;
  font-size: 13px;
}
.hero-demo-button:hover {
  background: #edf5ff;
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
.workflow-section {
  margin-top: 72px;
}
.page-transition {
  padding: 76px 24px 30px;
  border-top: 1px solid #e8eff8;
  background: #f8fbff;
  text-align: center;
}
.page-transition h2 {
  max-width: 1120px;
  margin: 0 auto;
  color: #132e4c;
  font-size: clamp(30px, 3.2vw, 42px);
  font-weight: 700;
  line-height: 1.5;
  letter-spacing: -1px;
  text-wrap: balance;
}
.page-transition h2 span {
  color: #2186ee;
  background: linear-gradient(transparent 78%, #2186ee12 78%);
  white-space: nowrap;
}
.page-transition::after {
  display: block;
  width: 44px;
  height: 3px;
  margin: 24px auto 0;
  border-radius: 2px;
  background: #2186ee;
  content: '';
}
.roxy-feature-section {
  --outcome-color: #2367b2;
  position: relative;
  padding: 86px 24px;
  scroll-margin-top: 70px;
}
.feature-creation,
.feature-analytics {
  background: #f8fbff;
}
.feature-creation {
  padding-top: 46px;
}
.feature-inner {
  display: grid;
  max-width: 1280px;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-items: center;
  gap: 88px;
  margin: auto;
}
.is-reversed .feature-inner {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
.is-reversed .feature-copy {
  order: 2;
}
.feature-copy {
  min-width: 0;
}
.feature-distribution {
  --outcome-color: #237b6d;
}
.feature-analytics {
  --outcome-color: #7063b0;
}
.feature-copy h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3vw, 38px);
  font-weight: 650;
  letter-spacing: -1.1px;
  line-height: 1.4;
}
.feature-copy h2 span {
  color: #5a7ca1;
  font-size: clamp(14px, 2.2vw, 28px);
}
.feature-copy h2 .feature-headline-row {
  display: flex;
  align-items: baseline;
  gap: clamp(8px, 1vw, 12px);
  white-space: nowrap;
}
@media (min-width: 761px) {
  .feature-copy h2 span {
    white-space: nowrap;
  }
}
.feature-description {
  margin: 0;
  max-width: 36em;
  color: #73849a;
  font-size: 12px;
  line-height: 1.9;
}
.feature-benefits {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 20px;
  margin: 22px 0 0;
  padding: 0;
  list-style: none;
}
.feature-benefits li {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #526c87;
  font-size: 11px;
  line-height: 1.8;
}
.feature-benefits svg {
  flex-shrink: 0;
  color: var(--outcome-color);
}
.feature-cta {
  margin-top: 24px;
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
.product-demo-section {
  padding-top: 70px;
}
.product-demo-heading {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 24px;
  text-align: center;
}
.product-demo-heading h2 {
  margin: 0 0 14px;
  font-size: 30px;
  font-weight: 650;
  line-height: 1.5;
  letter-spacing: -0.8px;
}
.product-demo-section :deep(.feature-showcase) {
  padding-top: 30px;
}
.audience-section {
  max-width: 1168px;
  margin: auto;
  padding: 88px 0 36px;
  scroll-margin-top: 84px;
}
.audience-heading {
  max-width: 760px;
  margin: 0 auto 40px;
  text-align: center;
}
.audience-heading h2 {
  margin: 0 0 18px;
  font-size: 30px;
  line-height: 1.5;
  font-weight: 650;
  letter-spacing: -0.7px;
}
.audience-heading p {
  margin: 0;
  color: #7c8da4;
  font-size: 13px;
  line-height: 1.9;
}
.audience-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.audience-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid #dce7f4;
  border-radius: 12px;
  background: white;
}
.audience-photo {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  background: #eef3f7;
}
.audience-content {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding: 24px 22px 20px;
}
.audience-card h3 {
  margin: 0 0 12px;
  font-size: 17px;
  font-weight: 600;
}
.audience-card p {
  flex: 1;
  margin: 0;
  color: #7c8da4;
  font-size: 12px;
  line-height: 1.9;
}
.audience-tag {
  display: block;
  margin-top: 22px;
  padding-top: 15px;
  border-top: 1px solid #e9eff6;
  color: #7c96b6;
  font-size: 10px;
}
.roxy-faq {
  display: grid;
  max-width: 1168px;
  grid-template-columns: 0.75fr 1.25fr;
  gap: 90px;
  margin: auto;
  padding: 65px 0 85px;
  scroll-margin-top: 84px;
}
.faq-heading h2 {
  margin: 0 0 15px;
  font-size: 32px;
  font-weight: 650;
  letter-spacing: -0.7px;
  line-height: 1.6;
}
.faq-heading > p {
  margin-bottom: 23px;
  color: #7c8da4;
  font-size: 13px;
  line-height: 1.9;
}
.faq-help-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #237aff;
  font-size: 13px;
  font-weight: 600;
}
.faq-list details {
  border-bottom: 1px solid #e8eef5;
}
.faq-list details:first-child {
  border-top: 1px solid #e8eef5;
}
.faq-list summary {
  display: flex;
  min-height: 62px;
  padding: 18px 0;
  align-items: center;
  gap: 13px;
  color: #315b85;
  font-size: 13px;
  line-height: 1.65;
  list-style: none;
  cursor: pointer;
}
.faq-list summary::-webkit-details-marker {
  display: none;
}
.faq-list summary svg {
  margin-left: auto;
  flex-shrink: 0;
  color: #91a6be;
  transition: transform 0.2s;
}
.faq-list details[open] summary svg {
  transform: rotate(180deg);
}
.faq-number {
  flex-shrink: 0;
  color: #9aacc1;
  font-size: 10px;
}
.faq-answer {
  padding: 0 25px 20px;
}
.faq-answer p {
  margin: 0;
  color: #7c8da4;
  font-size: 12px;
  line-height: 1.95;
}
.faq-answer a {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: 12px;
  color: #237aff;
  font-size: 12px;
}
.roxy-bottom-cta {
  position: relative;
  overflow: hidden;
  padding: 67px 24px 57px;
  background: radial-gradient(ellipse at 50% 120%, #275b9d, #143455 62%, #102c49);
  color: white;
  text-align: center;
}
.cta-content {
  position: relative;
  max-width: 760px;
  margin: auto;
  container-type: inline-size;
}
.roxy-bottom-cta h2 {
  margin: 0 0 18px;
  font-size: min(36px, 5.5cqi);
  line-height: 1.55;
  font-weight: 600;
  letter-spacing: -0.7px;
  white-space: nowrap;
}
.roxy-bottom-cta p {
  margin: 0 0 28px;
  color: #afc4df;
  font-size: 13px;
  line-height: 1.95;
}
.roxy-website .cta-white-button {
  min-width: 175px;
  min-height: 48px;
  background: white;
  color: #1f5797;
  box-shadow: none;
}
.roxy-website .cta-white-button:hover {
  background: #edf4ff;
}
.cta-note {
  display: block;
  margin-top: 20px;
  color: #8aaaca;
  font-size: 10px;
  letter-spacing: 2px;
}
.cta-orbit {
  position: absolute;
  top: -210px;
  left: 50%;
  width: 1000px;
  height: 1000px;
  border: 1px solid #d7e7ff0b;
  border-radius: 50%;
  transform: translateX(-50%);
  box-shadow:
    0 0 0 100px #d7e7ff04,
    0 0 0 210px #d7e7ff03;
  pointer-events: none;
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
  .feature-inner,
  .is-reversed .feature-inner {
    grid-template-columns: 1fr;
  }
  .is-reversed .feature-copy {
    order: 0;
  }
  .feature-demo {
    width: 100%;
    max-width: 760px;
    margin: auto;
  }
}
@media (max-width: 1200px) {
  .feature-inner {
    gap: 40px;
  }
  .audience-section,
  .roxy-faq,
  .roxy-site-footer {
    margin-right: 32px;
    margin-left: 32px;
  }
}
@media (max-width: 1000px) {
  .audience-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .roxy-site-nav {
    gap: 15px;
  }
  .roxy-site-nav a,
  .roxy-site-nav .nav-label {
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
    grid-template-columns: 1fr;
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
  .roxy-mobile-nav a,
  .roxy-mobile-nav .nav-label {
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
  .workflow-section {
    margin-top: 48px;
  }
  .page-transition {
    padding: 48px 24px 24px;
  }
  .page-transition h2 {
    font-size: 30px;
  }
  .page-transition::after {
    margin-top: 18px;
  }
  .roxy-feature-section {
    padding: 54px 24px;
    scroll-margin-top: 64px;
  }
  .feature-creation {
    padding-top: 32px;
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
  .product-demo-section {
    padding-top: 50px;
  }
  .product-demo-heading h2 {
    font-size: 25px;
  }
  .page-transition h2 {
    font-size: 28px;
  }
  .audience-section {
    margin: 0 24px;
    padding: 56px 0 12px;
  }
  .audience-heading {
    margin-bottom: 28px;
  }
  .audience-heading h2 {
    font-size: 25px;
  }
  .audience-grid {
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .audience-content {
    padding: 22px;
  }
  .roxy-bottom-cta {
    padding: 52px 24px 44px;
  }
  .roxy-bottom-cta h2 {
    font-size: min(30px, 5.5cqi);
  }
  .desktop-break {
    display: none;
  }
  .hero-audience {
    font-size: 9px;
  }
  .roxy-hero h1 {
    font-size: clamp(25px, 6.5vw, 39px);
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
  .roxy-site-footer {
    gap: 12px;
  }
  .roxy-site-footer > span:nth-child(2) {
    font-size: 8px;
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
