// Run after docs:build. Check generated pages so a theme update can't silently
// bring back eager sidebar rendering or preloads of the 3D engine.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = process.argv[2] || fileURLToPath(new URL('../docs/.vitepress/dist/', import.meta.url))
const read = (path) => readFileSync(resolve(dist, path), 'utf8')
const home = read('index.html')
const structure = read('general/structure/index.html')
const model = read('brands/patek-philippe/nautilus/5990.html')

function sidebar(html) {
  const nav = html.match(/<nav\b[^>]*id="VPSidebarNav"[^>]*>(.*?)<\/nav>/s)
  assert.ok(nav, '页面缺少知识目录')
  return nav[1]
}

assert.match(sidebar(home), /百达翡丽/)
assert.doesNotMatch(sidebar(home), /nautilus\/5990/, '首页不应渲染未展开的型号目录')
assert.match(sidebar(model), /nautilus\/5990/, '型号页应保留当前目录分支')
assert.doesNotMatch(sidebar(model), /rolex\/daytona\//)
assert.doesNotMatch(home, /<link [^>]*as="font"/, '系统字体主题无需预加载字体')
assert.doesNotMatch(structure, /<link [^>]*\/(stage|OrbitControls)\.[^"]+\.js"/)

const photos = model.match(/<img\b[^>]*>/g)
assert.ok(photos?.length > 1)
assert.match(photos[0], /loading="eager"/, '保留首图优先加载')
for (const photo of photos.slice(1)) assert.match(photo, /loading="lazy"/)
console.log('首屏检查通过，目录、预加载资源和图片加载顺序符合预期。')
