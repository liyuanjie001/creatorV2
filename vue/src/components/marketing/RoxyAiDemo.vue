<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Bot, Check, Pause, Play, RotateCcw, Send, Sparkles } from 'lucide-vue-next';

const root = ref<HTMLElement>();
const viewport = ref<HTMLElement>();
const phase = ref(0);
const paused = ref(false);
const visible = ref(true);
const inView = ref(false);
const reducedMotion = ref(false);
const prompt = ref('');
const replies = ref<{ role: 'user' | 'agent'; text: string }[]>([]);
const script = [
  { role: 'user', text: '帮我为护肤精华制作一条 15 秒短视频，面向海外用户，风格自然。' },
  { role: 'agent', text: '先从早晨护肤场景切入：开头展示使用情境，中段聚焦产品质地，结尾回到日常体验。' },
  { role: 'user', text: '开头再简洁一些，多一个产品质地的特写。' },
  { role: 'agent', text: '已调整为三个镜头：晨间开场 → 质地特写 → 使用感受。你可以继续描述想修改的内容。' },
];
const messages = computed(() => [...script.slice(0, phase.value + 1), ...replies.value]);
let timer: ReturnType<typeof setInterval> | undefined;
let observer: IntersectionObserver | undefined;
let motionQuery: MediaQueryList | undefined;
function stop() {
  if (timer !== undefined) clearInterval(timer);
  timer = undefined;
}
function sync() {
  stop();
  if (paused.value || !visible.value || !inView.value || reducedMotion.value || phase.value >= 4) return;
  timer = setInterval(() => {
    phase.value += 1;
  }, 1900);
}
watch([paused, visible, inView, reducedMotion, phase], sync);
watch([phase, () => replies.value.length], async () => {
  await nextTick();
  viewport.value?.scrollTo?.({
    top: viewport.value.scrollHeight,
    behavior: reducedMotion.value ? 'auto' : 'smooth',
  });
});
function replay() {
  replies.value = [];
  phase.value = reducedMotion.value ? 4 : 0;
  paused.value = false;
  sync();
}
function send() {
  const text = prompt.value.trim();
  if (!text) return;
  paused.value = true;
  phase.value = 4;
  replies.value.push(
    { role: 'user', text },
    {
      role: 'agent',
      text: `已记录你的调整方向「${text}」。可以将它用于开头、产品特写和结尾的分镜优化。此处为交互演示，未调用真实 AI 或生成视频。`,
    },
  );
  prompt.value = '';
}
function onVisibility() {
  visible.value = document.visibilityState !== 'hidden';
}
function onMotion() {
  reducedMotion.value = motionQuery?.matches ?? false;
  if (reducedMotion.value) phase.value = 4;
}
onMounted(() => {
  motionQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  onMotion();
  motionQuery?.addEventListener?.('change', onMotion);
  onVisibility();
  document.addEventListener('visibilitychange', onVisibility);
  if (typeof IntersectionObserver !== 'undefined' && root.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        inView.value = entry?.isIntersecting ?? false;
      },
      { threshold: 0.1 },
    );
    observer.observe(root.value);
  } else inView.value = true;
});
onBeforeUnmount(() => {
  stop();
  observer?.disconnect();
  document.removeEventListener('visibilitychange', onVisibility);
  motionQuery?.removeEventListener?.('change', onMotion);
});
</script>

<template>
  <div ref="root" class="ai-demo">
    <header>
      <div>
        <Bot :size="20" />
        <strong>智能创作</strong>
        <span>Agent 多轮对话演示</span>
      </div>
      <div class="ai-controls">
        <button
          v-if="!reducedMotion && phase < 4"
          type="button"
          :aria-label="paused ? '继续对话演示' : '暂停对话演示'"
          @click="paused = !paused"
        >
          <Play v-if="paused" :size="13" />
          <Pause v-else :size="13" />
          {{ paused ? '继续' : '暂停' }}
        </button>
        <button type="button" aria-label="重播对话演示" @click="replay">
          <RotateCcw :size="13" />
          重播
        </button>
      </div>
    </header>
    <div ref="viewport" class="ai-conversation" aria-label="AI 创作对话演示" :data-phase="phase">
      <div v-for="(message, index) in messages" :key="index" class="ai-message" :class="message.role">
        <span class="ai-avatar">{{ message.role === 'user' ? '我' : 'AI' }}</span>
        <p>{{ message.text }}</p>
      </div>
      <div v-if="phase >= 4" class="ai-storyboard">
        <strong>
          <Check :size="15" />
          分镜方案已就绪 · 示例
        </strong>
        <div class="ai-shots">
          <figure v-for="(title, index) in ['晨间开场', '质地特写', '使用感受']" :key="title">
            <img :src="`/images/creation-covers/cover-${index + 1}.jpg`" :alt="title" loading="lazy" />
            <figcaption>{{ index + 1 }} / {{ title }}</figcaption>
          </figure>
        </div>
      </div>
      <p v-else class="ai-thinking">
        <Sparkles :size="13" />
        {{ paused ? '演示已暂停，可继续或输入想法' : 'Agent 正在梳理创意…' }}
      </p>
    </div>
    <form class="ai-composer" @submit.prevent="send">
      <label for="ai-demo-prompt">试着和 Agent 对话</label>
      <div>
        <input
          id="ai-demo-prompt"
          v-model="prompt"
          maxlength="300"
          placeholder="例如：增加产品特写，节奏更轻快一些"
        />
        <button type="submit" :disabled="!prompt.trim()">
          <Send :size="14" />
          发送
        </button>
      </div>
      <small>仅为对话与分镜交互演示，不调用真实 AI，不消耗积分。</small>
    </form>
  </div>
</template>

<style scoped>
.ai-demo {
  display: flex;
  flex-direction: column;
  min-height: 550px;
  max-height: 670px;
  background: white;
  border-radius: 11px;
  color: #365471;
}
header,
header > div {
  display: flex;
  align-items: center;
  gap: 9px;
}
header {
  justify-content: space-between;
  padding: 18px 24px;
  border-bottom: 1px solid #e6edf5;
}
header svg {
  color: #3b94df;
}
header strong {
  font-size: 15px;
}
header span {
  font-size: 11px;
  color: #8c9fb4;
}
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 7px 10px;
  border: 1px solid #dbe8f5;
  border-radius: 7px;
  background: #f5faff;
  color: #437ba9;
  font-size: 11px;
  cursor: pointer;
}
button:disabled {
  opacity: 0.5;
  cursor: default;
}
button:focus-visible,
input:focus-visible {
  outline: 2px solid #77a9ea;
  outline-offset: 3px;
}
.ai-conversation {
  flex: 1;
  min-height: 300px;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 24px;
  scrollbar-width: thin;
}
.ai-message {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 0 0 16px;
}
.ai-message.user {
  flex-direction: row-reverse;
}
.ai-avatar {
  display: grid;
  flex: 0 0 29px;
  height: 29px;
  place-items: center;
  border-radius: 9px;
  background: #eaf4ff;
  color: #4586bd;
  font-size: 11px;
}
.ai-message p {
  margin: 0;
  padding: 12px 15px;
  max-width: 80%;
  border: 1px solid #e1eaf4;
  border-radius: 3px 12px 12px;
  background: #fafcff;
  font-size: 12px;
  line-height: 1.9;
  overflow-wrap: anywhere;
}
.ai-message.user p {
  border-radius: 12px 3px 12px 12px;
  background: #edf7ff;
}
.ai-storyboard {
  margin-left: 38px;
  padding: 16px;
  border: 1px solid #dceaf6;
  border-radius: 12px;
  background: #f8fbff;
}
.ai-storyboard > strong {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 12px;
  color: #418670;
}
.ai-shots {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 12px;
}
figure {
  margin: 0;
  overflow: hidden;
  border-radius: 8px;
  background: white;
}
figure img {
  display: block;
  width: 100%;
  height: 105px;
  object-fit: cover;
}
figcaption {
  padding: 9px;
  font-size: 11px;
}
.ai-thinking {
  display: flex;
  gap: 6px;
  align-items: center;
  margin-left: 38px;
  color: #8ca2b9;
  font-size: 11px;
}
.ai-composer {
  margin: 0 24px 20px;
  padding: 13px;
  border: 1px solid #dce7f3;
  border-radius: 11px;
}
.ai-composer label {
  display: block;
  margin-bottom: 8px;
  color: #587b9e;
  font-size: 11px;
}
.ai-composer > div {
  display: flex;
  gap: 8px;
}
input {
  flex: 1;
  min-width: 0;
  border: 0;
  padding: 8px 3px;
  color: #355772;
  background: transparent;
  font-size: 12px;
}
.ai-composer small {
  display: block;
  margin-top: 8px;
  color: #9aaabb;
  font-size: 10px;
}
@media (max-width: 600px) {
  header {
    padding: 14px 12px;
  }
  header span {
    display: none;
  }
  .ai-conversation {
    padding: 16px 12px;
  }
  .ai-composer {
    margin: 0 12px 14px;
  }
  .ai-message p {
    max-width: 88%;
  }
  .ai-storyboard {
    margin-left: 0;
  }
  .ai-shots {
    gap: 6px;
  }
  figure img {
    height: 82px;
  }
  figcaption {
    padding: 7px;
    font-size: 10px;
  }
}
</style>
