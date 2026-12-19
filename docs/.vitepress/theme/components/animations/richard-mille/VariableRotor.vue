<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'
import '../patek/reader.css'

const position = ref(2)
const pulse = ref(0)
const choice = ref(-1)
const spread = computed(() => position.value * 7 + 14)
function reset() {
  position.value = 2
  pulse.value = 0
  choice.value = -1
}
</script>
<template>
  <section id="rm-lab" class="pp-lab rm rotor" aria-label="RM 35-02 可变几何摆陀">
    <div class="pp-between">
      <strong>RM 35-02 · 可变几何摆陀</strong><button @click="reset">重新开始</button>
    </div>
    <small>先在实拍中找银色弧边，再移动示意图上的两片配重。实表由制表师开盖调节。</small>
    <div class="pp-split">
      <div>
        <div class="pp-pair">
          <div>
            <button
              class="pp-photo"
              aria-label="放大 RMAL1 背透"
              @click.self="($event.currentTarget as HTMLElement).querySelector('img')?.click()"
            >
              <img
                loading="lazy"
                :src="withBase('/images/brands/richard-mille/35-auto/rm-35-02-rmal1-caseback.jpg')"
                alt="RM 35-02 RMAL1 摆陀背透实拍"
              /></button
            ><small>背透实拍</small>
          </div>
          <div>
            <svg viewBox="0 0 160 160" role="img" aria-label="相对位置可调的扇形摆陀">
              <rect width="160" height="160" rx="14" fill="#14242d" />
              <circle
                cx="80"
                cy="80"
                r="72"
                stroke="#4b6574"
                stroke-width="6"
                stroke-dasharray="2 5"
                fill="none"
              />
              <g :key="pulse" :class="{ swing: pulse }">
                <path d="M80 80L17 95A65 65 0 0 0 143 95Z" fill="#303d48" stroke="#96a6b1" stroke-width="4" />
                <path d="M21 98A62 62 0 0 0 139 98" fill="none" stroke="#ccd4d7" stroke-width="9" />
                <g
                  v-for="side in [-1, 1]"
                  :key="side"
                  class="arm"
                  :style="{ transform: 'rotate(' + side * spread + 'deg)' }"
                >
                  <path d="M80 80V127" stroke="#809eaf" stroke-width="7" />
                  <rect x="71" y="108" width="18" height="23" rx="4" fill="#efbb70" />
                  <circle cx="80" cy="118" r="4" fill="#534f46" />
                </g>
                <circle cx="80" cy="80" r="9" fill="#c4d3db" stroke="#46555c" stroke-width="4" />
              </g></svg
            ><small>配重示意</small>
          </div>
        </div>
        <label
          >翼片相对位置 · {{ position + 1 }} / 6<input type="range" min="0" max="5" v-model.number="position"
        /></label>
        <div class="pp-row">
          <button :disabled="!position" @click="position--">靠近</button
          ><button @click="pulse++">模拟摆动</button
          ><button :disabled="position === 5" @click="position++">分开</button>
        </div>
      </div>
      <div class="pp-stack">
        <div class="pp-note">
          两片配重{{
            position < 2 ? '靠近中线' : position > 3 ? '向两侧展开' : '位于中间位置'
          }}，仍与弧形外缘一起绕中央轴摆动。调整配重分布能改变摆陀对手腕活动的响应。<small
            >仅演示相对位置，角度和摆速不代表实测参数。</small
          >
        </div>
        <b>和 RM 35-03 相比，佩戴者能直接做什么？</b>
        <button
          v-for="(label, i) in ['按左下键暂停上链', '透过底盖观察摆陀']"
          :key="label"
          :aria-pressed="choice === i"
          @click="choice = i"
        >
          {{ label }}
        </button>
        <small v-if="choice !== -1" aria-live="polite">{{
          choice
            ? '答对了。35-02 可从背面观察，35-03 才有壳侧运动键。'
            : '再看表壳左下方。35-02 没有运动键，配重调节由制表师完成。'
        }}</small>
      </div>
    </div>
  </section>
</template>
<style scoped>
.rotor > .pp-between {
  align-items: center;
}
.rotor > small {
  margin: 8px 0 14px;
}
.pp-pair {
  text-align: center;
}
.rotor .pp-photo {
  overflow: hidden;
  display: block;
  width: 100%;
  border-radius: 14px;
  aspect-ratio: 1;
  cursor: zoom-in;
}
.rotor .pp-photo img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  margin: 0;
  transform: scale(1.6);
}
svg {
  width: 100%;
  display: block;
}
.arm,
.swing {
  transform-origin: 80px 80px;
}
.arm {
  transition: transform 0.3s;
}
.swing {
  animation: swing 1.5s ease-in-out;
}
@keyframes swing {
  25% {
    transform: rotate(65deg);
  }
  58% {
    transform: rotate(-36deg);
  }
  80% {
    transform: rotate(15deg);
  }
}
.rotor label {
  display: block;
  margin-top: 12px;
}
.rotor input {
  display: block;
  width: 100%;
  accent-color: var(--vp-c-brand-1);
}
@media (prefers-reduced-motion: reduce) {
  .arm {
    transition: none;
  }
  .swing {
    animation: none;
  }
}
</style>
