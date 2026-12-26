import type { MarkdownRenderer } from 'vitepress'
import { makeLesson } from './lessons'
import { getCachedPhotoKindsSync, toPhotoLookupKey } from './photoKinds'

// Compose the reader from the existing article. Keep headings, inline links and
// captions as Markdown tokens so that search and the original anchors stay intact.
export function studyPages(md: MarkdownRenderer) {
  md.core.ruler.push('study-pages', (state) => {
    const { env, tokens, src } = state
    const path = env.relativePath
    if (!path || !/^(index\.md|brands\/|general\/)/.test(path)) return
    const start = tokens.findIndex((t) => t.type === 'heading_close' && t.tag === 'h1') + 1
    if (!start) return
    const component = (content: string) => {
      const token = new state.Token('html_block', '', 0)
      token.content = content + '\n'
      return token
    }
    const photoKinds = getCachedPhotoKindsSync()
    const intro = [component('<StudyIntro />')]
    // Defer article photos and originals in closed galleries, except for the
    // model cover moved to the top of the page below.
    for (const token of tokens) {
      for (const child of token.children ?? []) {
        if (child.type === 'image') {
          child.attrSet('loading', 'lazy')
          const imgSrc = child.attrGet('src') || ''
          const kind = photoKinds[toPhotoLookupKey(imgSrc)]
          if (kind) child.attrSet('data-photo-kind', kind)
        }
      }
    }
    if (/^brands\/[^/]+\/(?!comparisons\/)[^/]+\/[^/]+\.md$/.test(path)) {
      const image = tokens.findIndex((t) => t.type === 'inline' && t.children?.[0]?.type === 'image')
      if (image < 1 || tokens[image + 3]?.children?.[0]?.type !== 'em_open')
        throw new Error(path + ' 缺少主图或图注')
      const [photoStart, photo, photoEnd, ...caption] = tokens.splice(image - 1, 6)
      photo.children![0].attrSet('loading', 'eager')
      intro.push(
        component('<WatchBrief>'),
        photoStart,
        photo,
        photoEnd,
        component('</WatchBrief>'),
        component('<details class="cover-note"><summary>查看主图说明</summary>'),
        ...caption,
        component('</details>')
      )
    }
    const lesson = makeLesson(path, src)
    if (lesson) {
      const data = md.utils.escapeHtml(JSON.stringify(lesson))
      const comparison = component(`<VisualCompare :study="${data}" />`)
      // Put model comparisons first. Keep the original 3D introduction and animations.
      const table = tokens.findIndex((t) => t.type === 'table_open')
      const firstSection = tokens.findIndex((t) => t.type === 'heading_open' && t.tag === 'h2')
      const inline = tokens.findIndex((t) => t.type === 'html_block' && t.content.trim() === '<!-- study-compare -->')
      if (inline > start) tokens.splice(inline, 1, comparison)
      else if (path.includes('/comparisons/')) intro.push(comparison)
      else if (path.startsWith('general/') && table > start) tokens.splice(table, 0, comparison)
      else if (firstSection > start) tokens.splice(firstSection, 0, comparison)
      else intro.push(comparison)
    }
    tokens.splice(start, 0, ...intro)
  })
}
