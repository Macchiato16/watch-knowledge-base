import StudyIntro from './components/StudyIntro.vue'
import WatchBrief from './components/WatchBrief.vue'
import StudyTable from './components/StudyTable.vue'
import VisualCompare from './components/VisualCompare.vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import WatchStructure3D from './components/WatchStructure3D.vue'
import PartFocusButton from './components/PartFocusButton.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('WatchStructure3D', WatchStructure3D)
    app.component('PartFocusButton', PartFocusButton)
    app.component('StudyTable', StudyTable)
    app.component('StudyIntro', StudyIntro)
    app.component('WatchBrief', WatchBrief)
    app.component('VisualCompare', VisualCompare)
  }
} satisfies Theme
