# RoxyStudio 官网首页优化

## 两个版本入口

左下角「演示」面板同时保留两个官网版本：

- **Roxy 官网（1）**：保留原版布局、首屏环绕图、六种交互演示及四步产品预览；参考（2）更新首屏和工作流文案，并增加四类用户群体、5 条 FAQ 与底部 CTA。路由 `/roxy-website-demo-1`，源码 `src/pages/RoxyWebsiteOriginal.vue`。
- **Roxy 官网（2）**：当前优化版，沿用路由 `/roxy-website-demo`，源码 `src/pages/RoxyWebsiteDemo.vue`。

两个页面均独立全屏展示，可直接访问；原有官网链接继续进入当前优化版。

### 官网（1）当前文案与版式

- 首屏采用「AI 驱动的一站式海外社媒营销平台」定位和「用 AI，让出海社媒增长更简单」slogan，面向全球企业与品牌出海团队；保留免费体验、产品演示双入口和原有环绕图。
- 四步工作流围绕更快出内容、更易管账号、更高分发效率、更准做优化展开；保留产品演示，将测算示例替换为简短产品价值，移除额外闭环横幅。
- 用户群体为跨境电商企业、品牌出海团队、海外营销服务商、内容创作团队，使用工作场景照片。
- 官网（1）独立文案位于 `src/data/roxyWebsiteOriginal.ts`，FAQ 仅保留支持平台、账号绑定、视频与图文发布、积分消耗、团队协作 5 个问题，按 01–05 编号，保留对应回答及入口；官网（2）的 FAQ 保持不变。
- 页脚前增加深蓝底部 CTA，复用注册入口；新板块适配桌面、平板和手机。
- 初始原版备份仍保留在 `../../work/roxy-home-before/RoxyWebsiteDemo.vue`。

## 实现范围

在现有 Vue 3 + TypeScript + Vite 工程和 `/roxy-website-demo` 路由上优化，没有替换技术栈或重建项目。保留原有 `RoxyFeatureShowcase` 六种交互演示、`RoxyProductPreview` 产品预览、原始产品截图，以及所有业务路由。

页面顺序：导航、产品定位 Hero、三步核心流程、AI 创作、矩阵发布、数据分析、数据驱动优化、四类适用场景、产品能力展示、可交互产品演示、FAQ、深蓝 CTA、页脚。

- 首屏按用户追加要求恢复原有环绕式矩阵图：左侧账号组、中间平台服务概览、右侧五个平台；数字保留原有示例标签和说明。移除首屏底部的平台 Logo 横栏，新版标题与介绍保持不变。
- 功能区保留左右交替布局，使用原始截图和数据复盘预览。截图支持放大、Esc 关闭与焦点恢复。
- 功能区删除假设收益测算，产品能力卡明确标注为演示而非客户案例。
- FAQ 扩充至 11 条，保留原先的用户类型、从现有素材开始创作、平台实际可用性及数据分析边界等有效内容。
- 添加响应式布局、轻量滚动进入动画、悬停反馈、减少动态效果偏好、跳转主要内容入口和移动菜单。

## 文件

| 文件                                               | 变更                                                         |
| -------------------------------------------------- | ------------------------------------------------------------ |
| `src/pages/RoxyWebsiteDemo.vue`                    | 首页结构、文案呈现、导航、图片弹窗、滚动和菜单交互           |
| `src/components/marketing/RoxyHeroNetwork.vue`     | 复用原有环绕式矩阵图，适配新版首屏布局                       |
| `src/styles/roxy-website.css`                      | 官网独立 scoped 样式，桌面、平板和手机布局                   |
| `src/data/roxyWebsite.ts`                          | 流程、功能、场景、产品优势、FAQ 和 SEO 文案                  |
| `src/components/marketing/RoxyFeatureShowcase.vue` | 增加程序化聚焦支持，保留原演示交互                           |
| `src/router.ts`                                    | 仅官网展示页允许访客直接访问，其余访问锁、登录和权限保持生效 |
| `index.html`                                       | Title、Description、Open Graph 和主题色                      |
| `tests/roxy-home.unit.ts`                          | 首页内容、路由边界、导航、CTA、截图弹窗回归测试              |
| `tests/roxy-home.spec.ts`                          | 浏览器交互、图片、控制台、六种宽度与截图验收                 |
| `tests/roxy-demos.unit.ts`                         | 移除与新需求冲突的旧首页断言，保留浏览器演示和入口集成测试   |
| `../../work/roxy-home.playwright.config.ts`        | 独立官网浏览器验收配置                                       |

## 路由与实际交互

- 首页、AI 视频创作、矩阵发布、数据分析：页面内定位，不改动应用 Hash 路由。
- 价格套餐：`/purchase`；帮助中心：`/me?section=help`。
- 登录：`/auth?mode=login`；免费体验：`/auth?mode=register`。
- 功能 CTA：`/create`、`/accounts`、`/analytics?tab=content`、`/analytics?tab=compare&dimension=video`。
- 工作台访问仍需通过项目现有访问锁和登录校验。未登录时保留目标路径，验证后可继续。

## 当前边界

- 项目为前端原型。AI 生成、社媒 OAuth、发布、数据采集和支付均沿用已有模拟服务，没有在本次改动中接入真实后端。
- 没有可核实的客户案例或客户运营成果，因此使用已有产品界面展示能力，没有新增客户名称、评价或效果承诺。
- SEO 基础元数据已补齐，但现有应用为 Hash 路由的客户端渲染 SPA，正文仍依赖 JavaScript。正式上线若需稳定搜索收录，应另行配置官网独立路径及预渲染/SSR；当前没有擅自迁移路由或构建架构，也没有填写未经确认的线上 canonical 域名。

## 本地预览与验证

在 `creatorV2/vue` 中执行：

```powershell
npm run dev
```

访问 `http://127.0.0.1:5173/#/roxy-website-demo`。官网展示页无需登录，进入业务工作台时沿用原有访问流程。

```powershell
npm run build
npm test
npx playwright test --config ../../work/roxy-home.playwright.config.ts
```

浏览器测试配置连接已启动的本地开发服务。验收覆盖 1440、1280、1024、768、390、320px；检查无页面横向溢出、图片正常加载、无控制台错误，并验证移动导航、截图弹窗、演示切换、对话交互、FAQ 和 CTA。截图位于 `work/roxy-home-results`。

初次官网（2）优化时全量单元测试：31 个文件、452 项通过。

官网（1）本次更新验证：15 项相关单元测试、2 项官网浏览器测试、变更文件 ESLint 和生产构建均通过。浏览器测试覆盖官网（1）的 1440、1024、768、390、320px 布局，以及产品演示入口、适用人群导航、FAQ 键盘操作和注册 CTA；已人工检查桌面和手机截图。构建中的第三方依赖注释和大文件提示是非阻断警告。
