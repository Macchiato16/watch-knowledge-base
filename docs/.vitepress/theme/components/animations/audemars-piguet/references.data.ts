import { createContentLoader } from 'vitepress'

interface Configuration {
  ref: string
  name: string
  image: string
}
export declare const data: Configuration[]
// The chapter is the source of truth for both the configuration name and its product shot.
export default createContentLoader('brands/audemars-piguet/royal*/*.md', {
  includeSrc: true,
  transform(pages) {
    return pages
      .flatMap(({ src = '', url }) => {
        const files = Array.from(src.matchAll(/^!\[.*?\]\((\/images\/.*?)\)/gm), (m) => m[1])
        return Array.from(src.matchAll(/^### \d+\. Ref\. ([\w.]+)（(.+)）$/gm), ([, ref, name]) => {
          const image = files.find((f) => f.includes('ap-' + ref.toLowerCase().replaceAll('.', '-') + '.'))
          if (!image) throw new Error(url + ' 缺少配置图 ' + ref)
          return { ref, name: name.replace(/谢幕王炸|稀有|入门钢王|钢王|主力/g, ''), image }
        })
      })
      .sort((a, b) => a.ref.localeCompare(b.ref))
  },
})
