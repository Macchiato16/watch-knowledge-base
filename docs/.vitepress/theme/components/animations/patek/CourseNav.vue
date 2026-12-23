<script setup lang="ts">
import { useData, withBase } from 'vitepress'
import { course, shortNames, goals } from '../../../../brandCourse'

const { page } = useData()
const path = '/' + page.value.relativePath.replace(/(index)?\.md$/, '')
const { root, basics, exam, trade } = course(path.split('/')[2])
const firstLesson = path === root
const practical = trade.some((item) => item.link === path)
const chapters = practical ? trade : basics
const current = chapters.findIndex((item) => item.link === path)
</script>

<template>
  <nav class="course" aria-label="品牌学习目录">
    <details :open="practical && current === 0">
      <summary>
        <strong>{{ practical ? '二手收售实务' : '基础必修' }}</strong>
        {{ current < 0 ? '综合考核' : '第 ' + (current + 1) + ' / ' + chapters.length + ' 篇' }}
      </summary>
      <div class="chapters">
        <a
          v-for="(item, i) in chapters"
          :key="item.link"
          :href="withBase(item.link)"
          :aria-current="i === current ? 'page' : undefined"
        >
          <span>{{ String(i + 1).padStart(2, '0') }}</span><b>{{ item.text }}</b
          ><i>{{ practical ? item.text : shortNames[i] }}</i>
        </a>
      </div>
    </details>
    <div v-if="!firstLesson && (current === 0 || current < 0)" class="links">
      <a v-if="practical" :href="withBase(basics[0].link)">基础必修</a>
      <a v-else-if="current === 0" :href="withBase(exam.link)">综合考核</a>
      <a :href="withBase(root + 'comparisons/')">看图识表</a>
      <a :href="withBase(practical ? trade[4].link : trade[0].link)">{{
        practical ? '收表检查' : '二手收售实务'
      }}</a>
    </div>
    <div v-if="!practical && current >= 0" class="goals">
      <span>{{ page.frontmatter.lessonGoals ?? goals[current] }}</span>
      <div v-if="firstLesson">
        <a href="#collections">系列总览 ↓</a><a href="#highlights">重点系列 ↓</a>
      </div>
      <div v-else>
        <a href="#lab">动手试试 ↓</a><a href="#drill">章节练习 ↓</a
        ><a :href="withBase('/brands/exam#review')">错题中心</a>
      </div>
    </div>
    <div v-if="current < 0" class="links"><a :href="withBase('/brands/exam')">四品牌考核与错题 →</a></div>
  </nav>
</template>

<style scoped>
.goals {
  line-height: 1.6;
  font-size: max(0.88em, 14px);
  margin-top: 8px;
  color: var(--vp-c-text-2);
}
.goals > div {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
}
.goals a {
  padding: 7px 0;
  text-decoration: none;
}

.course {
  container-type: inline-size;
  margin-top: 8px;
}
.course details {
  margin: 0;
  border-block: 1px solid var(--vp-c-divider);
}
.course summary {
  padding: 10px 0;
  cursor: pointer;
  color: var(--vp-c-text-2);
}
summary strong {
  margin-right: 10px;
  color: var(--vp-c-text-1);
}
.chapters {
  display: grid;
  gap: 3px;
  padding-bottom: 10px;
}
@container (min-width: 17.5em) {
  .chapters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
.chapters b {
  font-weight: inherit;
}
.chapters i {
  display: none;
  font-style: normal;
}
@container (min-width: 17.5em) and (max-width: 31em) {
  .chapters b {
    display: none;
  }
  .chapters i {
    display: inline;
  }
}
.course a {
  text-decoration: none;
  min-height: 44px;
  display: flex;
  align-items: center;
  padding: 4px 5px;
}
.chapters a {
  color: var(--vp-c-text-1);
  border-radius: 7px;
}
.chapters span {
  color: var(--vp-c-text-2);
  font-variant-numeric: tabular-nums;
  margin-right: 0.5em;
  font-size: 0.9em;
}
.chapters [aria-current],
.chapters a:hover {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}
.links {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
}
.links a {
  padding-inline: 0;
}
</style>
