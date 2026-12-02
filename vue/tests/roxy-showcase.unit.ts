import { afterEach, expect, test } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import { nextTick } from 'vue';
import { createMemoryHistory, createRouter } from 'vue-router';
import RoxyFeatureShowcase from '@/components/marketing/RoxyFeatureShowcase.vue';

let wrapper: VueWrapper | undefined;
afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
  document.body.innerHTML = '';
});

async function open() {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', component: { template: '<div />' } },
      { path: '/auth', component: { template: '<div />' } },
    ],
  });
  await router.push('/');
  await router.isReady();
  wrapper = mount(RoxyFeatureShowcase, { attachTo: document.body, global: { plugins: [router] } });
  await nextTick();
  return wrapper;
}

test('六项功能默认可交互，也能切换对应截图', async () => {
  const app = await open();
  const tabs = app.findAll('[role="tab"]');
  expect(tabs.map((tab) => tab.text())).toEqual([
    '让想法更快成片',
    '找到爆款创作方向',
    '多平台账号一起管',
    '让团队配合更顺畅',
    '一条视频多平台发',
    '看清哪些内容有效',
  ]);
  const images = [
    ['ai-creation.jpg', '1167'],
    ['viral-videos.jpg', '1166'],
    ['media-accounts.jpg', '1162'],
    ['team-collaboration.jpg', '1163'],
    ['batch-publishing.jpg', '1168'],
    ['account-analytics.jpg', '1166'],
  ];
  for (let index = 0; index < tabs.length; index += 1) {
    await tabs[index]!.trigger('click');
    const panel = app.get('[role="tabpanel"]');
    expect(tabs[index]!.attributes('aria-selected')).toBe('true');
    expect(panel.attributes('id')).toBe(tabs[index]!.attributes('aria-controls'));
    expect(panel.attributes('aria-labelledby')).toBe(tabs[index]!.attributes('id'));
    expect(app.findAll('[role="tab"][tabindex="0"]')).toHaveLength(1);
    expect(app.find('.showcase-screenshot').exists()).toBe(false);
    expect(app.find('.ai-demo, .viral-explorer, .workspace-demo').exists()).toBe(true);
    await app.get('.showcase-view-toggle').trigger('click');
    expect(app.get('.showcase-screenshot').attributes('src')).toBe(
      '/images/roxy-showcase/' + images[index]![0],
    );
    expect(app.get('.showcase-screenshot').attributes('width')).toBe('1800');
    expect(app.get('.showcase-screenshot').attributes('height')).toBe(images[index]![1]);
    expect(app.get('.showcase-screenshot').attributes('alt')).toContain(tabs[index]!.text());
    expect(app.get('.showcase-view-toggle').text()).toBe('返回演示');
    await app.get('.showcase-view-toggle').trigger('click');
    expect(app.find('.showcase-screenshot').exists()).toBe(false);
  }
});

test('爆款视频即时搜索标题和关键词，并与品类和市场联合筛选', async () => {
  const app = await open();
  await app.get('#showcase-tab-viral').trigger('click');
  const search = app.get('input[aria-label="搜索爆款视频"]');
  await search.setValue('美甲');
  expect(app.findAll('.explorer-card')).toHaveLength(1);
  expect(app.get('.explorer-card').text()).toContain('免照灯美甲胶');
  await app.get('button[aria-label="清空关键词"]').trigger('click');
  expect(app.findAll('.explorer-card')).toHaveLength(5);
  await app.get('select[aria-label="筛选品类"]').setValue('美妆个护');
  expect(app.findAll('.explorer-card')).toHaveLength(3);
  await app.get('select[aria-label="筛选国家或地区"]').setValue('美国');
  expect(app.findAll('.explorer-card')).toHaveLength(2);
  await search.setValue('  MASCARA  makeup  ');
  expect(app.findAll('.explorer-card')).toHaveLength(1);
  expect(app.get('.explorer-card').text()).toContain('睫毛膏');
  expect(app.get('[role="status"]').text()).toContain('找到 1 条视频');
});

test('搜索无结果时显示空态，重置筛选恢复所有视频', async () => {
  const app = await open();
  await app.get('#showcase-tab-viral').trigger('click');
  await app.get('input[aria-label="搜索爆款视频"]').setValue('不存在的视频');
  await app.get('select[aria-label="筛选品类"]').setValue('运动健身');
  await app.get('select[aria-label="筛选国家或地区"]').setValue('巴西');
  expect(app.findAll('.explorer-card')).toHaveLength(0);
  expect(app.get('.explorer-empty').text()).toContain('没有找到匹配的视频');
  await app.get('.explorer-empty button').trigger('click');
  expect(app.findAll('.explorer-card')).toHaveLength(5);
  expect((app.get('input').element as HTMLInputElement).value).toBe('');
  expect((app.get('select[aria-label="筛选品类"]').element as HTMLSelectElement).value).toBe('');
  expect((app.get('select[aria-label="筛选国家或地区"]').element as HTMLSelectElement).value).toBe('');
});

test('每个视频的复刻入口都明确指向登录页', async () => {
  const app = await open();
  await app.get('#showcase-tab-viral').trigger('click');
  expect(app.get('.explorer-heading').text()).toContain('示例内容与数据');
  for (const card of app.findAll('.explorer-card')) {
    expect(card.findAll('dt').map((item) => item.text())).toEqual(['浏览量', '销量', '销售额']);
    expect(card.get('a').attributes('href')).toBe('/auth?mode=login');
    expect(card.get('a').text()).toBe('复刻');
    expect(card.get('a').attributes('aria-label')).toContain(card.get('h4').text());
  }
});

test('标签支持方向键、Home 和 End，焦点随选中项更新', async () => {
  const app = await open();
  await app.get('#showcase-tab-ai').trigger('keydown', { key: 'ArrowRight' });
  await nextTick();
  expect(app.get('#showcase-tab-viral').attributes('aria-selected')).toBe('true');
  expect(document.activeElement?.id).toBe('showcase-tab-viral');
  await app.get('#showcase-tab-viral').trigger('keydown', { key: 'End' });
  expect(app.get('#showcase-tab-analytics').attributes('aria-selected')).toBe('true');
  expect(document.activeElement?.id).toBe('showcase-tab-analytics');
  await app.get('#showcase-tab-analytics').trigger('keydown', { key: 'ArrowRight' });
  expect(app.get('#showcase-tab-ai').attributes('aria-selected')).toBe('true');
  await app.get('#showcase-tab-ai').trigger('keydown', { key: 'ArrowLeft' });
  expect(app.get('#showcase-tab-analytics').attributes('aria-selected')).toBe('true');
  await app.get('#showcase-tab-analytics').trigger('keydown', { key: 'Home' });
  expect(app.get('#showcase-tab-ai').attributes('aria-selected')).toBe('true');
  expect(document.activeElement?.id).toBe('showcase-tab-ai');
});

test('默认展示 AI 对话演示，可切换到原产品截图', async () => {
  const app = await open();
  expect(app.get('#showcase-tab-ai').attributes('aria-selected')).toBe('true');
  expect(app.get('.showcase-address').text()).toBe('RoxyStudio / 让想法更快成片');
  expect(app.find('.ai-demo').exists()).toBe(true);
  expect(app.find('.ai-controls').exists()).toBe(true);
  await app.get('.showcase-view-toggle').trigger('click');
  expect(app.get('.showcase-screenshot').attributes('src')).toBe('/images/roxy-showcase/ai-creation.jpg');
  expect(app.find('.ai-demo').exists()).toBe(false);
});

test('数据分析仍显示原截图与说明，支持回到一键发布', async () => {
  const app = await open();
  await app.get('#showcase-tab-publish').trigger('click');
  await app.get('#showcase-tab-publish').trigger('keydown', { key: 'ArrowRight' });
  expect(app.get('#showcase-tab-analytics').attributes('aria-selected')).toBe('true');
  expect(app.get('.showcase-caption-line').text()).toBe(
    '把播放、互动与粉丝变化放在一起看，找到值得继续尝试的内容方向。',
  );
  expect(app.get('.showcase-address').text()).toBe('RoxyStudio / 看清哪些内容有效');
  expect(app.find('.analytics-metrics').exists()).toBe(true);
  await app.get('.showcase-view-toggle').trigger('click');
  expect(app.get('.showcase-screenshot').attributes('src')).toBe(
    '/images/roxy-showcase/account-analytics.jpg',
  );
  await app.get('#showcase-tab-analytics').trigger('keydown', { key: 'ArrowLeft' });
  expect(app.get('#showcase-tab-publish').attributes('aria-selected')).toBe('true');
});
