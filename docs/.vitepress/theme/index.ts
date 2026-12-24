import StudyIntro from './components/StudyIntro.vue'
import WatchBrief from './components/WatchBrief.vue'
import StudyTable from './components/StudyTable.vue'
import VisualCompare from './components/VisualCompare.vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('StudyTable', StudyTable)
    app.component('StudyIntro', StudyIntro)
    app.component('WatchBrief', WatchBrief)
    app.component('VisualCompare', VisualCompare)
  }
} satisfies Theme
