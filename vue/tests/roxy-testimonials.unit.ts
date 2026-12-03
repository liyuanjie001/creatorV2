import { afterEach, expect, test } from 'vitest';
import { mount, type VueWrapper } from '@vue/test-utils';
import RoxyTestimonials from '@/components/marketing/RoxyTestimonials.vue';

let wrapper: VueWrapper | undefined;

afterEach(() => {
  wrapper?.unmount();
  wrapper = undefined;
});

test('评价区提供八张双排卡片，明确标注为示例而非真实客户背书', () => {
  wrapper = mount(RoxyTestimonials);
  expect(wrapper.find('.testimonial-eyebrow').exists()).toBe(false);
  expect(wrapper.get('h2').text().replace(/\s+/g, '')).toBe('全球200+万运营团队和专业人士信赖');
  expect(wrapper.get('.testimonial-disclaimer').text()).toBe('评价内容为场景示例，非真实用户反馈。');
  const cards = wrapper.findAll('.testimonial-group:not([aria-hidden]) .testimonial-card:not([aria-hidden])');
  expect(cards).toHaveLength(8);
  for (const card of cards) {
    expect(card.get('.testimonial-example').text()).toBe('示例');
    expect(card.get('blockquote').text().length).toBeGreaterThan(25);
    expect(card.get('figcaption strong').text()).not.toBe('');
  }
  expect(wrapper.text()).not.toMatch(/4\.8|8\.5M|已验证|真实评价|五星/);
  expect(wrapper.findAll('img')).toHaveLength(0);
});

test('双行连续滚动使用隐藏副本，第二行反向滚动且可暂停和恢复', async () => {
  wrapper = mount(RoxyTestimonials);
  const tracks = wrapper.findAll('.testimonial-track');
  expect(tracks).toHaveLength(2);
  expect(tracks[0]!.classes()).not.toContain('is-reversed');
  expect(tracks[1]!.classes()).toContain('is-reversed');
  const copies = wrapper.findAll('.testimonial-group[aria-hidden="true"]');
  expect(copies).toHaveLength(2);
  for (const copy of copies) {
    expect(copy.attributes('inert')).toBeDefined();
    expect(copy.findAll('.testimonial-card')).toHaveLength(8);
  }
  expect(wrapper.attributes('data-paused')).toBe('false');
  await wrapper.get('button[aria-label="暂停滚动评价"]').trigger('click');
  expect(wrapper.attributes('data-paused')).toBe('true');
  expect(wrapper.get('button').attributes('aria-pressed')).toBe('true');
  await wrapper.get('button[aria-label="继续滚动评价"]').trigger('click');
  expect(wrapper.attributes('data-paused')).toBe('false');
});

test('触摸或键盘浏览时暂停动画，保留可聚焦的滚动区域', async () => {
  wrapper = mount(RoxyTestimonials);
  const viewports = wrapper.findAll('.testimonial-viewport');
  for (const viewport of viewports) {
    expect(viewport.attributes('tabindex')).toBe('0');
    expect(viewport.attributes('role')).toBe('region');
    expect(viewport.attributes('aria-label')).toContain('用户评价示例');
  }
  await viewports[0]!.trigger('touchstart');
  expect(wrapper.attributes('data-paused')).toBe('true');
  await wrapper.get('button').trigger('click');
  await viewports[1]!.trigger('keydown', { key: 'ArrowRight' });
  expect(wrapper.attributes('data-paused')).toBe('true');
});
