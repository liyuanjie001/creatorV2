import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils';
import { createMemoryHistory } from 'vue-router';
import App from '@/App.vue';
import { createAppRouter } from '@/router';
import { ACCESS_STORAGE_KEY } from '@/lib/access';
import { identityService } from '@/services/identity';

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

async function open(path: string) {
  const router = createAppRouter(createMemoryHistory());
  await router.push(path);
  await router.isReady();
  wrapper = mount(App, { attachTo: document.body, global: { plugins: [router] } });
  await flushPromises();
  return { app: wrapper, router };
}

test('Roxy 浏览器演示独立全屏呈现，广告可打开官网演示，窗口管理仍保留', async () => {
  const { app, router } = await open('/roxy-browser-demo');

  expect(app.find('main.roxy-browser-demo').exists()).toBe(true);
  expect(app.find('.mac-menu-bar').exists()).toBe(true);
  expect(app.find('.mac-app-window').exists()).toBe(true);
  expect(app.find('.mac-dock').exists()).toBe(true);
  expect(app.find('aside.roxy-side-nav').exists()).toBe(true);
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  expect(app.text()).toContain('内容生产与矩阵分发');
  expect(app.text()).toContain('联动全球账号与达人，让世界看见你的品牌。');
  expect(app.findAll('.roxy-window-table tbody tr')).toHaveLength(4);

  const ad = app.find('.roxy-ad-slot');
  const pushSpy = vi.spyOn(router, 'push');
  await ad.trigger('click', { button: 0 });
  expect(pushSpy).toHaveBeenCalledWith('/roxy-website-demo');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo'));
  await flushPromises();
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');
  expect(app.find('main.roxy-website').exists()).toBe(true);

  await router.push('/roxy-browser-demo');
  await flushPromises();
  const windowManager = app.find('.roxy-side-nav button[aria-current="page"]');
  const managerPush = vi.spyOn(router, 'push');
  await windowManager.trigger('click');
  expect(managerPush).toHaveBeenCalledWith('/roxy');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy'));
  await flushPromises();
  expect(app.text()).toContain('窗口管理');
});

test('官网展示内容增长四步闭环，免费试用入口指向注册模式', async () => {
  const { app, router } = await open('/roxy-website-demo');

  expect(app.find('main.roxy-website').exists()).toBe(true);
  expect(app.find('aside[aria-label="一级导航"]').exists()).toBe(false);
  expect(app.find('h1').text().replace(/\s+/g, '')).toBe('内容创作与矩阵分发');
  expect(app.text()).toContain('AI 视频创作与海外社媒账号矩阵运营平台');
  expect(app.findAll('.roxy-workflow-step').map((step) => step.find('h3').text())).toEqual([
    'AI 创作视频',
    '一个视频，发布 5 平台',
    '查看内容表现',
    '数据反哺下一轮创作',
  ]);
  expect(app.findAll('.platform-row')).toHaveLength(5);
  for (const name of ['TikTok', 'YouTube', 'Instagram', 'Facebook', 'X (Twitter)']) {
    expect(app.find('.distribution-visual').text()).toContain(name);
  }
  expect(app.find('.analytics-visual').text()).toContain('示例数据');
  expect(app.find('.roxy-feedback-loop').text()).toContain('数据回到创作，增长形成闭环');
  expect(app.find('.roxy-preview-note').exists()).toBe(false);
  expect(app.find('.roxy-bottom-cta').exists()).toBe(false);
  expect(app.text()).not.toContain('平台支持及可用功能以实际服务为准');
  expect(app.text()).not.toContain('开始你的内容增长');
  expect(app.text()).not.toContain('1800');
  expect(app.find('.roxy-hero-buttons').findAll('a')).toHaveLength(1);
  expect(app.find('.roxy-hero-buttons a').text()).toBe('免费试用');
  expect(app.text()).not.toContain('了解四步流程');

  const trial = app.findAll('a').find((link) => link.text().includes('免费试用'));
  const trialHref = trial?.attributes('href');
  expect(trialHref).toBe('/auth?mode=register');
  if (!trialHref) throw new Error('免费试用注册链接不存在');

  await router.push(trialHref);
  await flushPromises();
  expect(router.currentRoute.value.path).toBe('/auth');
  expect(router.currentRoute.value.query.mode).toBe('register');
  expect(app.text()).toContain('创建帐号');
  expect(app.text()).toContain('注册并进入');
});

test('官网流程导航滚动到对应模块，不改变应用路由，移动菜单可关闭', async () => {
  const { app, router } = await open('/roxy-website-demo');
  const scroll = vi.fn();
  const workflow = app.find('#workflow').element;
  Object.defineProperty(workflow, 'scrollIntoView', { value: scroll, configurable: true });

  await app.find('.roxy-site-nav a[href="#workflow"]').trigger('click');
  expect(scroll).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');

  const menu = app.find('.roxy-mobile-menu');
  await menu.trigger('click');
  expect(menu.attributes('aria-expanded')).toBe('true');
  expect(app.find('.roxy-mobile-nav').exists()).toBe(true);
  await app.find('.roxy-mobile-nav a[href="#workflow"]').trigger('click');
  expect(scroll).toHaveBeenCalledTimes(2);
  expect(app.find('.roxy-mobile-nav').exists()).toBe(false);
  expect(menu.attributes('aria-expanded')).toBe('false');
  expect(router.currentRoute.value.path).toBe('/roxy-website-demo');

  for (const link of app.findAll('.roxy-site-nav a')) {
    expect(app.find(link.attributes('href')!).exists()).toBe(true);
  }
});

test('推广计划由留白分隔线独立分组，并使用彩色图标', async () => {
  const { app } = await open('/');
  const separator = app.find('[role="separator"][aria-label="推广计划分隔线"]');
  const promotion = app.find('nav a[aria-label="推广计划"]');

  expect(separator.exists()).toBe(true);
  expect(separator.classes()).toContain('my-3');
  expect(separator.element.nextElementSibling).toBe(promotion.element);
  expect(promotion.find('svg').classes()).toContain('text-orange-500');
  expect(promotion.find('svg').classes()).toContain('fill-orange-100');
});

test('左下角演示面板的 Roxy 选项打开各自的应用内演示页', async () => {
  const { app, router } = await open('/');

  expect(app.find('aside[aria-label="一级导航"] button[aria-label="演示"]').exists()).toBe(true);
  expect(app.find('header button[aria-label="演示"]').exists()).toBe(false);
  expect(app.find('aside[aria-label="一级导航"] button[aria-label="新手引导"]').exists()).toBe(false);
  await app.find('button[aria-label="演示"]').trigger('click');
  expect(
    app
      .find('[role="dialog"]')
      .findAll('button')
      .some((item) => item.text().includes('新手引导')),
  ).toBe(true);
  const browserOption = app
    .find('[role="dialog"]')
    .findAll('button')
    .find((item) => item.text().includes('Roxy 浏览器'));
  expect(browserOption).toBeDefined();
  await browserOption!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-browser-demo'));
  await flushPromises();
  expect(app.find('main.roxy-browser-demo').exists()).toBe(true);

  await router.push('/');
  await flushPromises();
  await app.find('button[aria-label="演示"]').trigger('click');
  const websiteOption = app
    .find('[role="dialog"]')
    .findAll('button')
    .find((item) => item.text().includes('Roxy 官网'));
  expect(websiteOption).toBeDefined();
  await websiteOption!.trigger('click');
  await vi.waitFor(() => expect(router.currentRoute.value.path).toBe('/roxy-website-demo'));
  await flushPromises();
  expect(app.find('main.roxy-website').exists()).toBe(true);
});
