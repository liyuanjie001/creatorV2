<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, CirclePlay, Expand, Menu, X } from 'lucide-vue-next';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui';
import RoxyFeatureShowcase from '@/components/marketing/RoxyFeatureShowcase.vue';
import RoxyProductPreview from '@/components/marketing/RoxyProductPreview.vue';
import RoxyHeroNetwork from '@/components/marketing/RoxyHeroNetwork.vue';
import {
  advantages,
  audiences,
  websiteFaqs,
  websiteFeatures,
  websiteSeo,
  workflow,
} from '@/data/roxyWebsite';

const root = ref<HTMLElement>();
const mobileMenuOpen = ref(false);
const imageOpen = ref(false);
const selectedImage = ref({ src: '', title: '', alt: '' });
const activeSection = ref('home');
const navItems = [
  { label: '首页', section: 'home' },
  { label: '应用场景', section: 'creation' },
  { label: '产品功能', section: 'distribution' },
  { label: '资源', section: 'analytics' },
  { label: '价格套餐', to: '/purchase' },
  { label: '帮助中心', to: '/me?section=help' },
];
let revealObserver: IntersectionObserver | undefined;
let sectionObserver: IntersectionObserver | undefined;
let motionQuery: MediaQueryList | undefined;

function showSection(id: string) {
  mobileMenuOpen.value = false;
  activeSection.value = id;
  const target = document.getElementById(id);
  target?.scrollIntoView?.({ behavior: motionQuery?.matches ? 'auto' : 'smooth', block: 'start' });
  target?.focus({ preventScroll: true });
}
function enlarge(src: string, title: string, alt: string) {
  selectedImage.value = { src: `/images/roxy-showcase/${src}`, title, alt };
  imageOpen.value = true;
}
function onEscape(event: KeyboardEvent) {
  if (event.key === 'Escape') mobileMenuOpen.value = false;
}
function revealAll() {
  root.value?.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
  revealObserver?.disconnect();
}
function onMotionChange() {
  if (motionQuery?.matches) revealAll();
}
onMounted(() => {
  document.title = websiteSeo.title;
  motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  motionQuery?.addEventListener?.('change', onMotionChange);
  document.addEventListener('keydown', onEscape);
  if (typeof IntersectionObserver !== 'undefined') {
    if (!motionQuery?.matches) {
      root.value?.classList.add('motion-ready');
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );
      root.value?.querySelectorAll('.reveal').forEach((element) => revealObserver?.observe(element));
    }
    sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) activeSection.value = entry.target.id;
        });
      },
      { rootMargin: '-15% 0px -55% 0px', threshold: 0 },
    );
    ['home', 'creation', 'distribution', 'analytics'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver?.observe(section);
    });
  }
});
onBeforeUnmount(() => {
  revealObserver?.disconnect();
  sectionObserver?.disconnect();
  motionQuery?.removeEventListener?.('change', onMotionChange);
  document.removeEventListener('keydown', onEscape);
});
</script>

<template>
  <main ref="root" class="roxy-website">
    <a class="skip-link" href="#home" @click.prevent="showSection('home')">跳到主要内容</a>
    <header class="roxy-header-wrap">
      <div class="roxy-site-header site-container">
        <a
          href="#home"
          class="roxy-site-brand"
          aria-label="RoxyStudio 首页"
          @click.prevent="showSection('home')"
        >
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>
            Roxy
            <span class="brand-studio">Studio</span>
            <i />
          </span>
        </a>
        <nav class="roxy-site-nav" aria-label="官网导航">
          <template v-for="item in navItems" :key="item.label">
            <RouterLink v-if="item.to" :to="item.to">{{ item.label }}</RouterLink>
            <a
              v-else
              :href="`#${item.section}`"
              :aria-current="activeSection === item.section ? 'location' : undefined"
              @click.prevent="showSection(item.section!)"
            >
              {{ item.label }}
            </a>
          </template>
        </nav>
        <div class="roxy-site-actions">
          <RouterLink to="/auth?mode=login" class="roxy-login">登录</RouterLink>
          <RouterLink to="/auth?mode=register" class="button button-primary nav-trial">
            立即免费体验
            <ArrowUpRight :size="15" />
          </RouterLink>
        </div>
        <button
          class="roxy-mobile-menu"
          type="button"
          :aria-label="mobileMenuOpen ? '关闭菜单' : '打开菜单'"
          :aria-expanded="mobileMenuOpen"
          aria-controls="roxy-mobile-nav"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <X v-if="mobileMenuOpen" :size="23" />
          <Menu v-else :size="23" />
        </button>
        <nav v-if="mobileMenuOpen" id="roxy-mobile-nav" class="roxy-mobile-nav" aria-label="移动端官网导航">
          <template v-for="item in navItems" :key="item.label">
            <RouterLink v-if="item.to" :to="item.to" @click="mobileMenuOpen = false">
              {{ item.label }}
              <ArrowUpRight :size="15" />
            </RouterLink>
            <a v-else :href="`#${item.section}`" @click.prevent="showSection(item.section!)">
              {{ item.label }}
              <ArrowRight :size="15" />
            </a>
          </template>
          <RouterLink to="/auth?mode=login" @click="mobileMenuOpen = false">
            登录
            <ArrowRight :size="15" />
          </RouterLink>
        </nav>
      </div>
    </header>

    <section id="home" class="roxy-hero" aria-labelledby="hero-title" tabindex="-1">
      <div class="hero-glow" aria-hidden="true" />
      <div class="site-container hero-grid">
        <div class="roxy-hero-copy">
          <span class="eyebrow hero-eyebrow">
            <span class="status-dot" />
            AI-POWERED SOCIAL MEDIA GROWTH
          </span>
          <h1 id="hero-title">
            AI 视频创作与
            <br />
            <span>海外社媒矩阵</span>
            <br />
            运营平台
          </h1>
          <p class="hero-subtitle">从内容创作到多平台发布，让出海营销更简单。</p>
          <p class="roxy-hero-description">
            通过 AI
            智能生成营销视频，统一管理海外社媒账号，一站式完成内容创作、矩阵发布与数据分析，帮助企业和创作者提升海外内容营销效率。
          </p>
          <ul class="hero-capabilities" aria-label="核心能力">
            <li>
              <Check :size="14" />
              AI 智能视频创作
            </li>
            <li>
              <Check :size="14" />
              海外社媒矩阵发布
            </li>
            <li>
              <Check :size="14" />
              内容数据分析
            </li>
          </ul>
          <div class="roxy-hero-buttons">
            <RouterLink to="/auth?mode=register" class="button button-primary">
              立即免费体验
              <ArrowUpRight :size="17" />
            </RouterLink>
            <a
              href="#product-showcase"
              class="button button-secondary"
              @click.prevent="showSection('product-showcase')"
            >
              <CirclePlay :size="18" />
              查看产品演示
            </a>
          </div>
          <p class="hero-footnote">
            <span />
            为出海企业、品牌团队与个人创作者打造
          </p>
        </div>
        <RoxyHeroNetwork />
      </div>
    </section>

    <section
      id="workflow"
      class="workflow-section site-container reveal"
      aria-labelledby="workflow-title"
      tabindex="-1"
    >
      <div class="section-heading">
        <span class="eyebrow">CREATE. PUBLISH. GROW.</span>
        <h2 id="workflow-title">从内容创作到海外增长，一站式完成</h2>
        <p>打通内容生产、账号发布与数据分析，让每一次内容创作都更有价值。</p>
      </div>
      <div class="workflow-grid">
        <a
          v-for="step in workflow"
          :key="step.number"
          :href="`#${step.target}`"
          class="workflow-card"
          @click.prevent="showSection(step.target)"
        >
          <div class="workflow-card-top">
            <span class="icon-tile"><component :is="step.icon" :size="22" /></span>
            <span class="step-number">
              {{ step.number }}
              <ArrowRight :size="20" />
            </span>
          </div>
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
          <div class="workflow-thumbnail">
            <img
              :src="`/images/roxy-showcase/${step.image}`"
              :alt="`${step.title}产品界面`"
              width="1800"
              height="1167"
              loading="lazy"
            />
          </div>
          <span class="workflow-detail">
            {{ step.detail }}
            <ArrowUpRight :size="15" />
          </span>
        </a>
      </div>
      <p class="workflow-note">创作 → 发布 → 分析 → 优化，连接下一次更有依据的创作。</p>
    </section>

    <section
      v-for="(feature, index) in websiteFeatures"
      :id="feature.id"
      :key="feature.id"
      class="roxy-feature-section"
      :class="{ 'is-reversed': index % 2 === 1, 'is-tinted': index % 2 === 0 }"
      :aria-labelledby="`heading-${feature.id}`"
      tabindex="-1"
    >
      <div class="feature-inner site-container reveal">
        <div class="feature-copy">
          <span class="eyebrow feature-eyebrow">
            <span>{{ feature.number }}</span>
            {{ feature.eyebrow }}
          </span>
          <h2 :id="`heading-${feature.id}`">
            {{ feature.headline[0] }}
            <br />
            <span>{{ feature.headline[1] }}</span>
          </h2>
          <p class="feature-description">{{ feature.description }}</p>
          <ul class="feature-points">
            <li v-for="point in feature.points" :key="point.title">
              <Check :size="15" />
              <div>
                <h3>{{ point.title }}</h3>
                <p>{{ point.description }}</p>
              </div>
            </li>
          </ul>
          <RouterLink :to="feature.cta.to" class="feature-cta">
            {{ feature.cta.label }}
            <ArrowRight :size="17" />
          </RouterLink>
        </div>
        <figure class="feature-demo">
          <div class="feature-window">
            <div class="window-chrome">
              <span class="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span>{{ feature.imageTitle }}</span>
              <span class="demo-badge">演示界面</span>
            </div>
            <button
              v-if="feature.image"
              class="screenshot-button"
              type="button"
              :aria-label="`放大${feature.imageTitle}截图`"
              @click="enlarge(feature.image, feature.imageTitle, feature.alt)"
            >
              <img
                :src="`/images/roxy-showcase/${feature.image}`"
                :alt="feature.alt"
                width="1800"
                height="1167"
                loading="lazy"
              />
              <span class="image-expand">
                <Expand :size="14" />
                放大查看
              </span>
            </button>
            <RoxyProductPreview v-else :scene="feature.scene" />
          </div>
          <figcaption>
            <span class="caption-dot" />
            {{ feature.caption }}
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      id="scenarios"
      class="audience-section site-container reveal"
      aria-labelledby="audience-title"
      tabindex="-1"
    >
      <div class="section-heading">
        <span class="eyebrow">BUILT FOR YOUR NEXT CHAPTER</span>
        <h2 id="audience-title">适用于不同类型的海外内容营销需求</h2>
        <p>无论是跨境电商、品牌出海，还是海外内容运营，都能通过 RoxyStudio 提升内容营销效率。</p>
      </div>
      <div class="audience-grid">
        <article v-for="audience in audiences" :key="audience.title" class="audience-card">
          <span class="icon-tile"><component :is="audience.icon" :size="23" /></span>
          <h3>{{ audience.title }}</h3>
          <p>{{ audience.description }}</p>
          <span class="audience-tag">{{ audience.tag }}</span>
        </article>
      </div>
    </section>

    <section class="advantage-section" aria-labelledby="advantage-title">
      <div class="site-container reveal">
        <div class="section-heading heading-row">
          <div>
            <span class="eyebrow">LESS FRICTION. MORE CREATION.</span>
            <h2 id="advantage-title">让海外内容营销更高效</h2>
            <p>把分散的工作连接起来，让创作、发布与复盘自然衔接。</p>
          </div>
          <span class="demo-label">
            <span class="status-dot" />
            产品能力演示 · 非客户案例
          </span>
        </div>
        <div class="advantage-grid">
          <a
            v-for="item in advantages"
            :key="item.title"
            :href="`#${item.target}`"
            class="advantage-card"
            @click.prevent="showSection(item.target)"
          >
            <div class="advantage-image">
              <img
                :src="`/images/roxy-showcase/${item.image}`"
                :alt="item.label"
                width="1800"
                height="1167"
                loading="lazy"
              />
              <span>{{ item.label }}</span>
            </div>
            <div class="advantage-copy">
              <span>
                <component :is="item.icon" :size="17" />
                <ArrowUpRight :size="18" />
              </span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
            </div>
          </a>
        </div>
      </div>
    </section>

    <section class="demo-section" aria-labelledby="demo-title">
      <div class="section-heading site-container reveal">
        <span class="eyebrow">TAKE A CLOSER LOOK</span>
        <h2 id="demo-title">亲手体验，你的下一种工作方式</h2>
        <p>切换场景，体验创作对话、账号管理与发布流程。以下为交互演示，未连接真实平台服务。</p>
      </div>
      <RoxyFeatureShowcase />
    </section>

    <section id="faq" class="roxy-faq site-container reveal" aria-labelledby="faq-title" tabindex="-1">
      <div class="faq-heading">
        <span class="eyebrow">GOOD QUESTIONS. CLEAR ANSWERS.</span>
        <h2 id="faq-title">
          开始之前，
          <br />
          你可能想了解
        </h2>
        <p>关于产品、使用方式与内容工作流。</p>
        <RouterLink to="/me?section=help" class="feature-cta">
          前往帮助中心
          <ArrowUpRight :size="16" />
        </RouterLink>
      </div>
      <div class="faq-list">
        <details v-for="(item, index) in websiteFaqs" :key="item.question" name="roxy-faq">
          <summary>
            <span class="faq-number">{{ String(index + 1).padStart(2, '0') }}</span>
            {{ item.question }}
            <ChevronDown :size="17" />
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
      <div class="site-container reveal">
        <span class="eyebrow">YOUR NEXT GREAT CONTENT STARTS HERE</span>
        <h2 id="cta-title">
          让海外内容营销，
          <br />
          从创作到增长更简单
        </h2>
        <p>
          用 AI 提升内容创作效率，用矩阵发布扩大内容触达，
          <br class="desktop-break" />
          用数据分析持续优化营销效果。
        </p>
        <RouterLink to="/auth?mode=register" class="button button-white">
          立即免费体验
          <ArrowUpRight :size="18" />
        </RouterLink>
        <span class="cta-note">创作 · 发布 · 分析 · 持续优化</span>
      </div>
    </section>

    <footer class="roxy-site-footer site-container">
      <div class="footer-main">
        <div>
          <a href="#home" class="roxy-site-brand" @click.prevent="showSection('home')">
            <img src="/favicon.svg" alt="" width="30" height="30" />
            <span>
              Roxy
              <span class="brand-studio">Studio</span>
              <i />
            </span>
          </a>
          <p>连接创作与增长，让好内容走向世界。</p>
        </div>
        <nav aria-label="页脚产品导航">
          <strong>产品</strong>
          <a href="#creation" @click.prevent="showSection('creation')">AI 视频创作</a>
          <a href="#distribution" @click.prevent="showSection('distribution')">矩阵发布</a>
          <a href="#analytics" @click.prevent="showSection('analytics')">数据分析</a>
        </nav>
        <nav aria-label="页脚资源导航">
          <strong>资源与支持</strong>
          <RouterLink to="/purchase">价格套餐</RouterLink>
          <RouterLink to="/me?section=help">帮助中心</RouterLink>
          <a href="#faq" @click.prevent="showSection('faq')">常见问题</a>
        </nav>
        <div class="footer-motto">
          <span>CREATE.</span>
          <span>PUBLISH.</span>
          <span class="motto-accent">GROW.</span>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© {{ new Date().getFullYear() }} RoxyStudio</span>
        <span>当前为产品交互原型 · 页面截图与数据用于演示</span>
        <a href="#home" @click.prevent="showSection('home')">回到顶部 ↑</a>
      </div>
    </footer>

    <Dialog v-model:open="imageOpen">
      <DialogContent class="w-[calc(100vw-32px)] max-w-[1200px] gap-2 rounded-2xl bg-white p-4 sm:p-6">
        <DialogTitle>{{ selectedImage.title }}</DialogTitle>
        <DialogDescription>产品界面截图 · 数据仅用于演示。按 Esc 或点击关闭返回页面。</DialogDescription>
        <img :src="selectedImage.src" :alt="selectedImage.alt" class="mt-2 h-auto w-full rounded-lg" />
      </DialogContent>
    </Dialog>
  </main>
</template>

<style scoped src="../styles/roxy-website.css"></style>
