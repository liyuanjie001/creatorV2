<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { BarChart3, Flame, Link2, Send, Sparkles, UsersRound } from 'lucide-vue-next';
import RoxyViralExplorer from './RoxyViralExplorer.vue';
import RoxyAiDemo from './RoxyAiDemo.vue';
import RoxyWorkspaceDemo from './RoxyWorkspaceDemo.vue';

const features = [
  {
    id: 'ai',
    label: '让想法更快成片',
    icon: Sparkles,
    caption: '不用从空白开始，把产品和想法交给 AI，在对话中逐步完善创意、脚本与分镜。',
    image: 'ai-creation.jpg',
    height: 1167,
  },
  {
    id: 'viral',
    label: '找到爆款创作方向',
    icon: Flame,
    caption: '先看目标市场里什么内容受欢迎，再参考播放与销售数据选题，登录后即可开启复刻创作。',
    image: 'viral-videos.jpg',
    height: 1166,
  },
  {
    id: 'accounts',
    label: '多平台账号一起管',
    icon: Link2,
    caption: '把分散的海外社媒账号放在一处，快速找到要运营的账号，减少来回切换。',
    image: 'media-accounts.jpg',
    height: 1162,
  },
  {
    id: 'team',
    label: '让团队配合更顺畅',
    icon: UsersRound,
    caption: '邀请同事一起创作和发布，按项目分配账号与资源，让每个人清楚自己的分工。',
    image: 'team-collaboration.jpg',
    height: 1163,
  },
  {
    id: 'publish',
    label: '一条视频多平台发',
    icon: Send,
    caption: '选好视频与目标账号，统一安排多平台发布，把重复操作留给系统。',
    image: 'batch-publishing.jpg',
    height: 1168,
  },
  {
    id: 'analytics',
    label: '看清哪些内容有效',
    icon: BarChart3,
    caption: '把播放、互动与粉丝变化放在一起看，找到值得继续尝试的内容方向。',
    image: 'account-analytics.jpg',
    height: 1166,
  },
];
const activeId = ref('ai');
const viewMode = ref<'demo' | 'screenshot'>('demo');
const active = computed(() => features.find((feature) => feature.id === activeId.value)!);
const workspaceScene = computed(() => {
  const id = activeId.value;
  return id === 'team' || id === 'publish' || id === 'analytics' ? id : 'accounts';
});
const tabButtons = ref<HTMLButtonElement[]>([]);
async function selectFeature(id: string, focus = false) {
  activeId.value = id;
  viewMode.value = 'demo';
  if (focus) {
    await nextTick();
    tabButtons.value[features.findIndex((feature) => feature.id === id)]?.focus();
  }
}

function onTabKeydown(event: KeyboardEvent, index: number) {
  let next = index;
  if (event.key === 'ArrowRight') next = (index + 1) % features.length;
  else if (event.key === 'ArrowLeft') next = (index - 1 + features.length) % features.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = features.length - 1;
  else return;
  event.preventDefault();
  void selectFeature(features[next]!.id, true);
}
</script>

<template>
  <section id="product-showcase" class="feature-showcase" aria-labelledby="showcase-title" tabindex="-1">
    <h2 id="showcase-title" class="showcase-sr-only">看看 RoxyStudio 能帮你做什么</h2>
    <div class="showcase-tabs" role="tablist" aria-label="产品使用场景演示">
      <button
        v-for="(feature, index) in features"
        :id="`showcase-tab-${feature.id}`"
        :key="feature.id"
        ref="tabButtons"
        type="button"
        role="tab"
        :aria-selected="activeId === feature.id"
        :aria-controls="`showcase-panel-${feature.id}`"
        :tabindex="activeId === feature.id ? 0 : -1"
        :class="{ 'is-active': activeId === feature.id }"
        @click="selectFeature(feature.id)"
        @keydown="onTabKeydown($event, index)"
      >
        <component :is="feature.icon" :size="17" aria-hidden="true" />
        {{ feature.label }}
      </button>
    </div>
    <p class="showcase-caption-line">{{ active.caption }}</p>
    <div
      :id="`showcase-panel-${active.id}`"
      class="showcase-panel"
      role="tabpanel"
      :aria-labelledby="`showcase-tab-${active.id}`"
      tabindex="0"
    >
      <div class="showcase-chrome">
        <span class="showcase-window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span class="showcase-address">RoxyStudio / {{ active.label }}</span>
        <button
          type="button"
          class="showcase-view-toggle"
          :aria-pressed="viewMode === 'screenshot'"
          @click="viewMode = viewMode === 'demo' ? 'screenshot' : 'demo'"
        >
          {{ viewMode === 'demo' ? '查看截图' : '返回演示' }}
        </button>
      </div>
      <div v-if="viewMode === 'screenshot'" class="screenshot-viewport">
        <img
          :key="active.id"
          class="showcase-screenshot"
          :src="`/images/roxy-showcase/${active.image}`"
          :alt="`${active.label}：${active.caption}`"
          width="1800"
          :height="active.height"
          loading="lazy"
        />
      </div>
      <RoxyViralExplorer v-else-if="activeId === 'viral'" />
      <RoxyAiDemo v-else-if="activeId === 'ai'" />
      <RoxyWorkspaceDemo v-else :key="activeId" :scene="workspaceScene" />
    </div>
  </section>
</template>

<style scoped>
.feature-showcase {
  max-width: 1216px;
  margin: 0 auto;
  padding: 54px 24px 12px;
  scroll-margin-top: 90px;
  color: #173552;
}
.showcase-sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.showcase-tabs {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.showcase-tabs button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 21px;
  border: 1px solid transparent;
  border-radius: 30px;
  background: #f2f5f8;
  color: #718195;
  font-size: 13px;
  font-weight: 550;
  cursor: pointer;
  transition:
    background 0.2s,
    color 0.2s;
}
.showcase-tabs button:hover {
  background: #e9eff6;
  color: #2d557c;
}
.showcase-tabs button.is-active {
  background: #173552;
  color: white;
  box-shadow: 0 5px 15px #17355214;
}
button:focus-visible,
.showcase-panel:focus-visible {
  outline: 3px solid #77a9ea;
  outline-offset: 4px;
}
.showcase-caption-line {
  margin: 18px 0 28px;
  color: #8a9aaf;
  font-size: 12px;
  text-align: center;
  line-height: 1.8;
}
.showcase-panel {
  overflow: hidden;
  border: 1px solid #e5ebf2;
  border-radius: 19px;
  background: #f0f3f7;
  padding: 0 9px 9px;
  box-shadow: 0 24px 65px #294e7710;
}
.showcase-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: 42px;
  padding: 0 10px;
}
.showcase-window-dots {
  display: flex;
  gap: 6px;
  min-width: 80px;
}
.showcase-window-dots i {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #f3857c;
}
.showcase-window-dots i:nth-child(2) {
  background: #f1c56a;
}
.showcase-window-dots i:nth-child(3) {
  background: #72c69a;
}
.showcase-address {
  min-width: 250px;
  padding: 5px 20px;
  border-radius: 20px;
  background: #ffffffa8;
  color: #8895a6;
  font-size: 10px;
  text-align: center;
}
.showcase-view-toggle {
  min-width: 80px;
  border: 1px solid #dce6f1;
  border-radius: 6px;
  background: #ffffffa8;
  padding: 5px 8px;
  color: #6e87a3;
  font-size: 9px;
  cursor: pointer;
}
.screenshot-viewport {
  min-height: 400px;
  overflow-x: auto;
  border-radius: 11px;
  background: white;
}
.showcase-screenshot {
  display: block;
  width: 100%;
  height: auto;
}
@media (max-width: 900px) {
  .showcase-tabs button {
    padding: 11px 16px;
    font-size: 12px;
  }
}
@media (max-width: 600px) {
  .feature-showcase {
    padding: 34px 16px 8px;
  }
  .showcase-tabs {
    gap: 7px;
  }
  .showcase-tabs button {
    gap: 5px;
    padding: 9px 12px;
    font-size: 10px;
  }
  .showcase-tabs button svg {
    width: 14px;
    height: 14px;
  }
  .showcase-caption-line {
    margin: 15px 8px 20px;
    font-size: 10px;
  }
  .showcase-panel {
    border-radius: 13px;
    padding: 0 5px 5px;
  }
  .showcase-chrome {
    height: 35px;
    gap: 8px;
    padding: 0 5px;
  }
  .showcase-window-dots {
    min-width: 34px;
    gap: 4px;
  }
  .showcase-window-dots i {
    width: 6px;
    height: 6px;
  }
  .showcase-address {
    min-width: 0;
    flex: 1;
    padding: 5px 8px;
    font-size: 8px;
  }
  .showcase-view-toggle {
    min-width: 0;
    font-size: 7px;
  }
  .screenshot-viewport {
    min-height: 0;
    scrollbar-width: thin;
  }
  .showcase-screenshot {
    width: 820px;
    max-width: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
</style>
