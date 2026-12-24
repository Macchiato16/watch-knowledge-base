// Run after docs:build. Check generated pages so a theme update can't silently
// bring back eager sidebar rendering or preloads of the 3D engine.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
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

const headers = read('_headers')
assert.match(headers, /^\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable$/m)
assert.match(headers, /^\/images\/\*\s+Cache-Control: public, max-age=604800$/m)
assert.doesNotMatch(headers, /^\/\*/m, '页面和路由索引需要及时更新')
const assets = readdirSync(resolve(dist, 'assets'), { recursive: true })
for (const name of assets.filter(name => /\.(js|css)$/.test(name))) {
  assert.match(name, /\.[\w-]{8}\./, '长缓存资源需要带版本号 ' + name)
}

const preview = photos[0].match(/5990_5\.png\.[a-f0-9]{12}\.webp/)?.[0]
assert.ok(preview, '5990 首图应使用带版本号的 WebP')
const folder = resolve(dist, 'images/brands/patek-philippe/study')
assert.ok(existsSync(resolve(folder, preview)))
assert.ok(statSync(resolve(folder, preview)).size < statSync(resolve(folder, '5990_5.png')).size)
assert.ok(
  assets.some(name => name.endsWith('.js') && read('assets/' + name).includes(preview)),
  '客户端路由需与服务端首图一致'
)
console.log('首屏检查通过，目录、预加载资源、图片及缓存规则符合预期。')
