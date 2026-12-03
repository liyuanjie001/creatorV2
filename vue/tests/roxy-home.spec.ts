import { test, expect } from '@playwright/test';

test('官网（1）保留原版演示并呈现更新文案、用户群体、FAQ 和 CTA', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/roxy-website-demo-1');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('海外社媒营销平台');
  await expect(page.locator('.feature-benefits')).toHaveCount(4);
  await expect(page.locator('.network-platforms .network-node')).toHaveCount(5);
  await expect(page.locator('.audience-card')).toHaveCount(4);
  await expect(page.locator('.faq-list details')).toHaveCount(5);
  await expect(page.locator('.roxy-site-nav .nav-label')).toHaveText([
    '应用场景',
    '产品功能',
    '资源',
    '价格套餐',
    '帮助中心',
  ]);
  await expect(page.locator('.roxy-site-nav a')).toHaveCount(1);

  for (const width of [1440, 1200, 1101, 1024, 768, 600, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      .toBe(true);
    const columns = await page
      .locator('.audience-grid')
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
    expect(columns).toBe(width > 1000 ? 4 : width > 600 ? 2 : 1);
    const accentSizes = await page
      .locator('.feature-copy h2 span')
      .evaluateAll((elements) => [...new Set(elements.map((element) => getComputedStyle(element).fontSize))]);
    expect(accentSizes).toHaveLength(1);
    const workflowFrames = await page.locator('.feature-demo .workflow-preview').evaluateAll((frames) =>
      frames.map((frame) => {
        const rect = frame.getBoundingClientRect();
        const content = frame.querySelector('.preview-content')!;
        return {
          width: Math.round(rect.width),
          height: Math.round(rect.height),
          contentFits: content.scrollHeight <= content.clientHeight + 1,
        };
      }),
    );
    expect(workflowFrames).toHaveLength(4);
    expect(
      new Set(workflowFrames.map((frame) => `${frame.width}x${frame.height}`)).size,
      `viewport ${width}: ${JSON.stringify(workflowFrames)}`,
    ).toBe(1);
    expect(workflowFrames.every((frame) => frame.contentFits)).toBe(true);
    const accountsFit = await page
      .locator('#distribution .account-table-scroll')
      .evaluate((element) => element.scrollHeight <= element.clientHeight + 1);
    expect(accountsFit).toBe(true);
    const publishFits = await page
      .locator('#analytics .publish-layout')
      .evaluate((element) => element.scrollHeight <= element.clientHeight + 1);
    expect(publishFits).toBe(true);
    await expect(page.locator('#insights .bar-chart > span')).toHaveCount(7);
    const exposureTrend = page.locator('#analytics .exposure-trend');
    await expect(exposureTrend).toBeVisible();
    await expect(exposureTrend.locator('.exposure-weeks li')).toHaveCount(4);
    expect(await exposureTrend.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    const summaryRow = await page.locator('#insights .feature-headline-row').evaluate((element) => {
      const mainElement = element.querySelector('.feature-headline-main')!;
      const summaryElement = element.querySelector('.feature-headline-summary')!;
      const main = mainElement.getBoundingClientRect();
      const summary = summaryElement.getBoundingClientRect();
      const mainStyle = getComputedStyle(mainElement);
      const summaryStyle = getComputedStyle(summaryElement);
      const row = element.getBoundingClientRect();
      return {
        sameRow: summary.left > main.right && summary.top < main.bottom,
        fits: summary.right <= row.right + 1,
        sameStyle: ['fontSize', 'fontWeight', 'color', 'letterSpacing', 'lineHeight'].every(
          (key) =>
            mainStyle[key as keyof CSSStyleDeclaration] === summaryStyle[key as keyof CSSStyleDeclaration],
        ),
      };
    });
    expect(summaryRow).toEqual({ sameRow: true, fits: true, sameStyle: true });
    if (width > 760) {
      const headline = await page.locator('#distribution h2 span').evaluate((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        const text = range.getBoundingClientRect();
        const column = element.closest('.feature-copy')!.getBoundingClientRect();
        return { lines: range.getClientRects().length, fits: text.right <= column.right + 1 };
      });
      expect(headline).toEqual({ lines: 1, fits: true });
    }
    if ([1440, 390].includes(width)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath(`original-hero-${width}.png`) });
      await page
        .locator('#audiences')
        .screenshot({ path: testInfo.outputPath(`original-audiences-${width}.png`) });
      await page
        .locator('.roxy-bottom-cta')
        .screenshot({ path: testInfo.outputPath(`original-cta-${width}.png`) });
      for (const step of ['creation', 'distribution', 'analytics', 'insights']) {
        await page
          .locator(`#${step} .feature-demo`)
          .screenshot({ path: testInfo.outputPath(`original-workflow-${step}-${width}.png`) });
      }
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: '打开菜单' }).click();
  await expect(page.locator('.roxy-mobile-nav .nav-label')).toHaveCount(5);
  await page.locator('.roxy-mobile-nav').getByRole('link', { name: '首页', exact: true }).click();
  await expect(page.locator('.roxy-mobile-nav')).toHaveCount(0);
  await expect(page.locator('#hero-title')).toBeInViewport();
  expect(new URL(page.url()).hash).toBe('#/roxy-website-demo-1');

  await page.locator('.hero-demo-button').click();
  await expect(page.locator('#product-showcase')).toBeInViewport();
  await page.getByRole('tab', { name: '找到爆款创作方向' }).click();
  await expect(page.getByRole('tab', { name: '找到爆款创作方向' })).toHaveAttribute('aria-selected', 'true');

  const firstQuestion = page.locator('.faq-list details').nth(0);
  const secondQuestion = page.locator('.faq-list details').nth(1);
  await firstQuestion.locator('summary').click();
  await expect(firstQuestion.locator('.faq-answer')).toBeVisible();
  await secondQuestion.locator('summary').click();
  await expect(firstQuestion).not.toHaveAttribute('open', '');
  await expect(secondQuestion).toHaveAttribute('open', '');
  await secondQuestion.locator('summary').press('Enter');
  await expect(secondQuestion).not.toHaveAttribute('open', '');
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('#faq').screenshot({ path: testInfo.outputPath('original-faq.png') });
  expect(errors).toEqual([]);

  await expect(page.locator('.faq-help-link')).toHaveAttribute('href', '#/me?section=help');
  await page.locator('.roxy-bottom-cta').getByRole('link', { name: '立即免费体验' }).click();
  await expect(page).toHaveURL(/#\/unlock\?redirect=/);
});

test('官网在桌面、平板、手机完整呈现并支持导航、演示、FAQ 和截图预览', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/#/roxy-website-demo');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI 视频创作与');
  await expect(page).toHaveTitle('RoxyStudio - AI 视频创作与海外社媒矩阵发布平台');
  await expect(page.locator('.workflow-card')).toHaveCount(3);
  await expect(page.locator('.roxy-feature-section')).toHaveCount(4);
  await expect(page.locator('.audience-card')).toHaveCount(4);
  await expect(page.locator('.network-accounts .network-node')).toHaveCount(3);
  await expect(page.locator('.network-platforms .network-node')).toHaveCount(5);
  await expect(page.locator('.hero-metric')).toHaveCount(4);
  await expect(page.locator('.platform-strip')).toHaveCount(0);

  for (const width of [1440, 1280, 1024, 768, 390, 320]) {
    await page.setViewportSize({ width, height: width < 700 ? 844 : 1000 });
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
      .toBe(true);
    const gridColumns = await page
      .locator('.workflow-grid')
      .evaluate((element) => getComputedStyle(element).gridTemplateColumns.split(' ').length);
    expect(gridColumns).toBe(width < 700 ? 1 : 3);
    await expect(page.locator('.nav-trial')).toBeVisible();
    if ([1440, 768, 390, 320].includes(width)) {
      // Visit each section so lazy images are loaded before the full-page capture.
      for (const section of await page.locator('main.roxy-website > section').all()) {
        await section.scrollIntoViewIfNeeded();
      }
      await expect
        .poll(() =>
          page
            .locator('main.roxy-website img')
            .evaluateAll((images) =>
              images.every(
                (image) => image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0,
              ),
            ),
        )
        .toBe(true);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: testInfo.outputPath(`homepage-${width}.png`), fullPage: true });
      if ([1440, 390].includes(width))
        await page.screenshot({ path: testInfo.outputPath(`hero-${width}.png`) });
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: '打开菜单' }).click();
  await expect(page.locator('.roxy-mobile-nav')).toBeVisible();
  await page.locator('.roxy-mobile-nav').getByRole('link', { name: '应用场景', exact: true }).click();
  await expect(page.locator('.roxy-mobile-nav')).toHaveCount(0);
  await expect(page.locator('#creation')).toBeInViewport();
  expect(new URL(page.url()).hash).toBe('#/roxy-website-demo');
  await page.getByRole('button', { name: '打开菜单' }).click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.roxy-mobile-nav')).toHaveCount(0);

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('#creation .screenshot-button').click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('dialog').locator('img')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(page.locator('#creation .screenshot-button')).toBeFocused();

  await page.locator('.roxy-hero-buttons').getByRole('link', { name: '查看产品演示' }).click();
  await expect(page.locator('#product-showcase')).toBeInViewport();
  await page.getByRole('tab', { name: '多平台账号一起管' }).click();
  await expect(page.getByRole('tab', { name: '多平台账号一起管' })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('button', { name: '查看截图', exact: true }).click();
  await expect(page.locator('.showcase-screenshot')).toBeVisible();
  await page.getByRole('button', { name: '返回演示', exact: true }).click();
  await page.getByRole('tab', { name: '让想法更快成片' }).click();
  await page.getByPlaceholder('例如：增加产品特写，节奏更轻快一些').fill('增加产品特写');
  await page.locator('.ai-composer button').click();
  await expect(page.locator('.ai-message').last()).toContainText('增加产品特写');

  const firstQuestion = page.locator('.faq-list details').first();
  await firstQuestion.locator('summary').click();
  await expect(firstQuestion).toHaveAttribute('open', '');
  await expect(firstQuestion.locator('.faq-answer')).toBeVisible();
  await firstQuestion.locator('summary').press('Enter');
  await expect(firstQuestion).not.toHaveAttribute('open', '');

  await page.locator('footer').scrollIntoViewIfNeeded();
  const brokenImages = await page
    .locator('img')
    .evaluateAll((images) =>
      images.flatMap((image) =>
        image instanceof HTMLImageElement && image.complete && image.naturalWidth === 0 ? [image.src] : [],
      ),
    );
  expect(brokenImages).toEqual([]);
  expect(errors).toEqual([]);
  await page.locator('.roxy-bottom-cta').screenshot({ path: testInfo.outputPath('bottom-cta.png') });
  await page.locator('.roxy-bottom-cta').getByRole('link', { name: '立即免费体验' }).click();
  await expect(page).toHaveURL(/#\/unlock\?redirect=/);
  await expect(page.getByText('输入访问密码')).toBeVisible();
});
