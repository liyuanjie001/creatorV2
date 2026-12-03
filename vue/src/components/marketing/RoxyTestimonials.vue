<script setup lang="ts">
import { Pause, Play, Quote } from 'lucide-vue-next';
import { ref } from 'vue';

const paused = ref(false);

// Layout examples only. Replace with authorized customer feedback before publication.
const reviewExamples = [
  {
    id: 'seller-ideas',
    topic: '爆款选题',
    quote:
      '先按品类和市场看看热门视频，再整理自己的产品卖点。比起对着空白文档想选题，我更需要这样的内容参考。',
    role: '跨境电商卖家',
    context: '商品内容与选题',
    avatar: '电商',
    tone: 'blue',
  },
  {
    id: 'brand-distribution',
    topic: '矩阵分发',
    quote:
      '希望把不同平台的账号和发布计划放在一起管理。一份素材准备好后，就能接着安排各个平台的内容，不用来回切换工具。',
    role: '品牌内容运营',
    context: '海外社媒矩阵',
    avatar: '品牌',
    tone: 'violet',
  },
  {
    id: 'agency-accounts',
    topic: '账号管理',
    quote:
      '同时负责多个品牌，最关心的是账号和任务能不能看清楚。把待发布内容和执行状态集中起来，跟进工作会更有条理。',
    role: '海外营销服务商',
    context: '多品牌内容运营',
    avatar: '服务',
    tone: 'teal',
  },
  {
    id: 'creator-ai',
    topic: 'AI 创作',
    quote:
      '我想先把创意说清楚，再逐步调整视频内容。用对话推进创作，可以把注意力更多放在表达上，而不是研究复杂的操作。',
    role: '独立内容创作者',
    context: '创意表达与视频制作',
    avatar: '创作',
    tone: 'peach',
  },
  {
    id: 'seller-schedule',
    topic: '发布排期',
    quote:
      '面向不同市场做内容，不只是把视频发出去。能提前安排发布计划、查看每个账号的任务状态，日常运营才不容易遗漏。',
    role: '跨境店铺运营',
    context: '多市场内容排期',
    avatar: '店铺',
    tone: 'teal',
  },
  {
    id: 'brand-analytics',
    topic: '内容数据',
    quote:
      '发完之后，我想知道哪些内容带来了播放和互动。把分散的数据放在一处看，才能更方便地判断下一条内容该怎么做。',
    role: '品牌增长团队',
    context: '内容表现与复盘',
    avatar: '增长',
    tone: 'blue',
  },
  {
    id: 'agency-team',
    topic: '团队协作',
    quote:
      '选题、素材和发布经常需要多人配合。希望大家围绕同一套内容与任务协作，减少反复确认，把精力留给内容本身。',
    role: '内容工作室',
    context: '团队内容协作',
    avatar: '团队',
    tone: 'peach',
  },
  {
    id: 'creator-improve',
    topic: '持续优化',
    quote:
      '比起只看一条视频的播放量，我更想对比不同内容的表现。复盘有了方向，再开始下一轮创作，才不会一直凭感觉尝试。',
    role: '海外社媒创作者',
    context: '数据驱动创作',
    avatar: '社媒',
    tone: 'violet',
  },
];

const reviewRows = [reviewExamples, [...reviewExamples.slice(4), ...reviewExamples.slice(0, 4)]];
</script>

<template>
  <section
    id="testimonials"
    class="roxy-testimonials"
    :data-paused="paused"
    aria-labelledby="testimonials-title"
  >
    <div class="testimonial-heading">
      <h2 id="testimonials-title">
        全球 <span>200+ 万</span> 运营团队和专业人士信赖
      </h2>
      <p>从一条视频到一个内容矩阵，看看不同角色关心什么。</p>
    </div>

    <div id="testimonial-rows" class="testimonial-rows">
      <div
        v-for="(row, rowIndex) in reviewRows"
        :key="rowIndex"
        class="testimonial-viewport"
        role="region"
        :aria-label="`用户评价示例，第 ${rowIndex + 1} 行`"
        tabindex="0"
        @touchstart.passive="paused = true"
        @keydown.left="paused = true"
        @keydown.right="paused = true"
      >
        <div class="testimonial-track" :class="{ 'is-reversed': rowIndex === 1 }">
          <div
            v-for="copy in 2"
            :key="copy"
            class="testimonial-group"
            :aria-hidden="copy === 2 ? 'true' : undefined"
            :inert="copy === 2 ? true : undefined"
          >
            <figure
              v-for="(review, reviewIndex) in row"
              :key="review.id"
              class="testimonial-card"
              :aria-hidden="reviewIndex >= 4 ? 'true' : undefined"
              :inert="reviewIndex >= 4 ? true : undefined"
            >
              <div class="testimonial-card-top">
                <span class="testimonial-topic">{{ review.topic }}</span>
                <Quote :size="19" class="testimonial-quote-icon" aria-hidden="true" />
              </div>
              <blockquote>{{ review.quote }}</blockquote>
              <figcaption>
                <span class="testimonial-avatar" :class="`avatar-${review.tone}`" aria-hidden="true">
                  {{ review.avatar }}
                </span>
                <span class="testimonial-author">
                  <strong>{{ review.role }}</strong>
                  <span>{{ review.context }}</span>
                </span>
                <span class="testimonial-example">示例</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </div>

    <div class="testimonial-footer">
      <span class="testimonial-disclaimer">评价内容为场景示例，非真实用户反馈。</span>
      <button
        class="testimonial-motion-toggle"
        type="button"
        :aria-label="paused ? '继续滚动评价' : '暂停滚动评价'"
        :aria-pressed="paused"
        aria-controls="testimonial-rows"
        @click="paused = !paused"
      >
        <component :is="paused ? Play : Pause" :size="13" aria-hidden="true" />
        {{ paused ? '继续滚动' : '暂停滚动' }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.roxy-testimonials {
  --review-gap: 18px;
  width: 100%;
  margin: 64px 0 0;
  padding: 48px 0 32px;
  background: white;
  scroll-margin-top: 84px;
}
.testimonial-heading {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 24px;
  text-align: center;
}
.testimonial-heading h2 {
  margin: 0 0 16px;
  color: #132e4c;
  font-size: 30px;
  font-weight: 650;
  letter-spacing: -0.8px;
  line-height: 1.5;
}
.testimonial-heading h2 span {
  display: inline-block;
  color: #5a7ca1;
}
.testimonial-heading p {
  margin: 0;
  color: #69819c;
  font-size: 13px;
  line-height: 1.8;
}
.testimonial-disclaimer {
  color: #73839b;
  font-size: 10px;
  line-height: 1.7;
}
.testimonial-footer {
  display: flex;
  width: 100%;
  max-width: 1280px;
  box-sizing: border-box;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin: 20px auto 0;
  padding: 0 32px;
}
.testimonial-motion-toggle {
  display: inline-flex;
  min-height: 36px;
  flex-shrink: 0;
  align-items: center;
  gap: 6px;
  border: 0;
  border-radius: 6px;
  padding: 6px 10px;
  background: #f5f8fc;
  color: #647f9c;
  font-size: 10px;
  cursor: pointer;
  transition: background 0.2s;
}
.testimonial-motion-toggle:hover {
  background: #eaf2fb;
}
.testimonial-motion-toggle:focus-visible,
.testimonial-viewport:focus-visible {
  outline: 2px solid #397fc8;
  outline-offset: 4px;
}
.testimonial-rows {
  display: grid;
  gap: var(--review-gap);
  margin-top: 36px;
  mask-image: linear-gradient(to right, transparent, #000 36px, #000 calc(100% - 36px), transparent);
}
.testimonial-viewport {
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: none;
}
.testimonial-viewport::-webkit-scrollbar {
  display: none;
}
.testimonial-track {
  display: flex;
  width: max-content;
  gap: var(--review-gap);
  padding: 5px 0 9px;
  animation: review-drift 65s linear infinite;
}
.testimonial-track.is-reversed {
  animation-direction: reverse;
  animation-duration: 72s;
}
.roxy-testimonials[data-paused='true'] .testimonial-track,
.testimonial-rows:hover .testimonial-track,
.testimonial-rows:focus-within .testimonial-track {
  animation-play-state: paused;
}
.testimonial-group {
  display: flex;
  min-width: 100vw;
  flex-shrink: 0;
  gap: var(--review-gap);
}
.testimonial-card {
  display: flex;
  width: 320px;
  min-height: 218px;
  box-sizing: border-box;
  flex: 1 0 320px;
  flex-direction: column;
  margin: 0;
  padding: 24px;
  border: 1px solid #e3ebf5;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 16px #1b4c7d06;
}
.testimonial-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.testimonial-topic {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #6687ac;
  font-size: 11px;
  font-weight: 500;
}
.testimonial-quote-icon {
  color: #c1d5ed;
}
.testimonial-example {
  margin-left: auto;
  color: #8090a4;
  font-size: 9px;
}
.testimonial-card blockquote {
  flex: 1;
  margin: 14px 0 20px;
  color: #526b85;
  font-size: 12px;
  line-height: 1.85;
}
.testimonial-card figcaption {
  display: flex;
  align-items: center;
  gap: 11px;
}
.testimonial-avatar {
  display: grid;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  place-items: center;
  border: 1px solid #edf2f8;
  border-radius: 50%;
  font-size: 11px;
  font-weight: 600;
}
.avatar-blue {
  background: #edf4ff;
  color: #3f6da6;
}
.avatar-violet {
  background: #f3f0fb;
  color: #73609d;
}
.avatar-teal {
  background: #edf7f4;
  color: #397e76;
}
.avatar-peach {
  background: #fbf2ec;
  color: #9c6b51;
}
.testimonial-author {
  display: grid;
  gap: 4px;
}
.testimonial-author strong {
  color: #284563;
  font-size: 12px;
  font-weight: 600;
}
.testimonial-author > span {
  color: #6d819b;
  font-size: 10px;
}
@keyframes review-drift {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(calc(-50% - var(--review-gap) / 2));
  }
}
@media (max-width: 640px) {
  .roxy-testimonials {
    --review-gap: 14px;
    margin-top: 48px;
    padding: 24px 0;
  }
  .testimonial-heading {
    padding: 0 20px;
  }
  .testimonial-heading h2 {
    font-size: 25px;
  }
  .testimonial-heading p {
    font-size: 12px;
  }
  .testimonial-rows {
    margin-top: 24px;
    mask-image: linear-gradient(to right, transparent, #000 12px, #000 calc(100% - 12px), transparent);
  }
  .testimonial-footer {
    align-items: flex-start;
    gap: 12px;
    padding: 0 20px;
  }
  .testimonial-motion-toggle {
    min-height: 40px;
  }
  .testimonial-card {
    width: min(78vw, 300px);
    flex-basis: min(78vw, 300px);
    min-height: 218px;
    padding: 20px;
    border-radius: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .testimonial-motion-toggle {
    transition: none;
  }
  .testimonial-motion-toggle,
  .testimonial-group[aria-hidden='true'] {
    display: none;
  }
  .testimonial-track {
    animation: none;
    transform: none;
  }
  .testimonial-rows {
    mask-image: none;
  }
  .testimonial-viewport {
    scrollbar-width: thin;
    scrollbar-color: #d0deed transparent;
  }
  .testimonial-viewport::-webkit-scrollbar {
    display: block;
    height: 5px;
  }
  .testimonial-viewport::-webkit-scrollbar-thumb {
    background: #d0deed;
    border-radius: 4px;
  }
}
</style>
