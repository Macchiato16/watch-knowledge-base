import type { MarkdownRenderer } from 'vitepress'

// Leave VitePress in charge of inline markup, links and the original table.
export function studyTables(md: MarkdownRenderer) {
  md.core.ruler.after('inline', 'general-tables', ({ tokens, env }) => {
    if (!env.relativePath?.startsWith('general/')) return
    let headers: string[] = []
    let column = 0
    let start = -1
    for (const [i, token] of tokens.entries()) {
      switch (token.type) {
        case 'table_open':
          headers = []
          start = i
          break
        case 'th_open':
          headers.push(tokens[i + 1].content)
          break
        case 'tr_open':
          column = 0
          break
        case 'td_open':
          token.attrSet('style', `--column-display: var(--column-${column}, block)`)
          token.attrSet('data-label', headers[column++])
          if (tokens[i + 1].content.length < 14) token.attrSet('class', 'brief')
          break
        case 'table_close':
          tokens[start].meta = { headers }
      }
    }
  })
  const open = md.renderer.rules.table_open!
  md.renderer.rules.table_open = (tokens, i, options, env, renderer) => {
    const headers = tokens[i].meta?.headers
    const table = open(tokens, i, options, env, renderer)
    if (!headers) return table
    const labels = md.utils.escapeHtml(JSON.stringify(headers))
    return `<StudyTable :labels="${labels}">\n${table}`
  }
  md.renderer.rules.table_close = (tokens, i, options, env, renderer) =>
    renderer.renderToken(tokens, i, options) + (env.relativePath?.startsWith('general/') ? '</StudyTable>\n' : '')
}
