import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { createMemoryHistory } from 'vue-router';
import App from '@/App.vue';
import { createAppRouter } from '@/router';
import { ACCESS_STORAGE_KEY } from '@/lib/access';
import { identityService } from '@/services/identity';
import { websiteFeatures, websiteSeo } from '@/data/roxyWebsite';

let wrapper: VueWrapper | undefined;
beforeEach(() => {
  localStorage.clear();
  identityService.demo();
  localStorage.setItem(ACCESS_STORAGE_KEY, __ACCESS_PASSWORD_HASH__);
});
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});
async function open() {
  const router = createAppRouter(createMemoryHistory());
  await router.push('/roxy-website-demo');
  await router.isReady();
  wrapper = mount(App, { attachTo: document.body, global: { plugins: [router] } });
  await flushPromises();
  return { app: wrapper, router };
}

test('官网可独立访问，业务页仍受访问锁保护', async () => {
  identityService.logout();
  localStorage.removeItem(ACCESS_STORAGE_KEY);
  const { app, router } = await open();
  expect(app.find('main.roxy-website').exists()).toBe(true);
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  await router.push('/analytics');
  expect(router.currentRoute.value.name).toBe('unlock');
  expect(router.currentRoute.value.query.redirect).toBe('/analytics');
});

test('首屏保留新版定位并恢复原有环绕式矩阵图，移除平台横栏', async () => {
  const { app } = await open();
  expect(app.findAll('h1')).toHaveLength(1);
  expect(app.get('h1').text().replace(/\s+/g, '')).toBe('AI视频创作与海外社媒矩阵运营平台');
  expect(document.title).toBe(websiteSeo.title);
  expect(app.findAll('.network-accounts .network-node')).toHaveLength(3);
  expect(app.findAll('.network-platforms .network-node')).toHaveLength(5);
  expect(app.findAll('.orbit-track')).toHaveLength(2);
  expect(app.get('.data-example-badge').text()).toBe('示例数据');
  expect(app.get('#hero-metrics-note').text()).toContain('非平台实际运营统计');
  expect(app.find('.platform-strip').exists()).toBe(false);
  expect(app.find('.hero-product-window').exists()).toBe(false);
  expect(app.findAll('.hero-capabilities li')).toHaveLength(3);
  expect(app.findAll('.workflow-card')).toHaveLength(3);
  expect(app.findAll('.roxy-feature-section')).toHaveLength(4);
  expect(app.findAll('.audience-card')).toHaveLength(4);
  expect(app.findAll('.advantage-card')).toHaveLength(3);
  expect(app.get('.advantage-section .demo-label').text()).toContain('非客户案例');
  expect(app.findAll('.hero-metric')).toHaveLength(4);
  expect(app.find('.feature-outcomes').exists()).toBe(false);
  expect(app.get('.roxy-bottom-cta').text()).toContain('从创作到增长更简单');
  for (const feature of websiteFeatures) {
    const section = app.get(`#${feature.id}`);
    expect(section.findAll('.feature-points li')).toHaveLength(4);
    expect(section.get('.feature-cta').attributes('href')).toBe(feature.cta.to);
    expect(section.get('h2').text().replace(/\s+/g, '')).toBe(feature.headline.join('').replace(/\s+/g, ''));
  }
  expect(app.get('#insights .product-preview').text()).toContain('示例数据');
  for (const img of app.findAll('img')) expect(img.attributes('alt')).toBeDefined();
});

test('导航和流程卡滚动到正确模块，移动菜单支持关闭且不破坏 Hash 路由', async () => {
  const { app, router } = await open();
  const scroll = vi.fn();
  Object.defineProperty(app.get('#creation').element, 'scrollIntoView', { value: scroll });
  await app.get('.roxy-site-nav a[href="#creation"]').trigger('click');
  expect(scroll).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  await app.get('.roxy-mobile-menu').trigger('click');
  expect(app.get('.roxy-mobile-menu').attributes('aria-expanded')).toBe('true');
  await app.get('.roxy-mobile-nav a[href="#creation"]').trigger('click');
  expect(scroll).toHaveBeenCalledTimes(2);
  expect(app.find('.roxy-mobile-nav').exists()).toBe(false);
  await app.get('.roxy-mobile-menu').trigger('click');
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  await flushPromises();
  expect(app.find('.roxy-mobile-nav').exists()).toBe(false);
  expect(router.currentRoute.value.fullPath).toBe('/roxy-website-demo');
  for (const link of app.findAll('a[href^="#"]')) {
    expect(app.find(link.attributes('href')!).exists()).toBe(true);
  }
});

test('免费体验打开现有注册页，登录明确使用登录模式', async () => {
  const { app, router } = await open();
  expect(app.get('.roxy-login').attributes('href')).toBe('/auth?mode=login');
  await app.get('.roxy-hero-buttons .button-primary').trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.fullPath).toBe('/auth?mode=register'));
  await flushPromises();
  expect(app.text()).toContain('注册并进入');
});

test.each(websiteFeatures)('$id 功能入口可达，未登录时保留目标', async (feature) => {
  const { app, router } = await open();
  identityService.logout();
  await app.get(`#${feature.id} .feature-cta`).trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.name).toBe('auth'));
  expect(router.currentRoute.value.query.redirect).toBe(feature.cta.to);
});

test('价格与帮助导航复用已有路由，FAQ 保留原问题并增加新问题', async () => {
  const { app } = await open();
  expect(app.get('.roxy-site-nav a[href="/purchase"]').text()).toBe('价格套餐');
  expect(app.get('.roxy-site-nav a[href="/me?section=help"]').text()).toBe('帮助中心');
  expect(app.findAll('.faq-list details')).toHaveLength(11);
  for (const question of [
    'RoxyStudio 适合谁使用？',
    '必须从零开始制作内容吗？',
    '数据分析可以保证内容增长吗？',
    'AI 视频创作如何消耗积分？',
  ]) {
    expect(app.get('.faq-list').text()).toContain(question);
  }
});

test('截图放大复用可访问对话框，关闭后返回页面', async () => {
  const { app } = await open();
  await app.get('#creation .screenshot-button').trigger('click');
  await flushPromises();
  const dialog = document.querySelector('[role="dialog"]');
  expect(dialog?.textContent).toContain('AI 创作工作台');
  expect(dialog?.querySelector('img')?.getAttribute('src')).toBe('/images/roxy-showcase/ai-creation.jpg');
  (dialog?.querySelector('button[aria-label="关闭"]') as HTMLButtonElement).click();
  await flushPromises();
  expect(document.querySelector('[role="dialog"]')).toBeNull();
});
