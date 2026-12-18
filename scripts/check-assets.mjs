import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const ledger = 'specs/素材来源'
const images = 'docs/public/images'
const sync = process.argv.includes('--sync')
const index = ledger + '/README.md'
const gaps = ledger + '/素材缺口.md'
const marker = '<!-- generated -->'
const read = (file) => readFileSync(join(root, file), 'utf8')
const errors = []
const entries = new Map()
const columns = ['本地文件', '素材类型', '画面说明', '来源平台', '来源页', '原图']
const groups = new Map()

function* files(dir) {
  for (const item of readdirSync(join(root, dir), { withFileTypes: true })) {
    const path = dir + '/' + item.name
    if (item.isFile()) yield path
    else if (
      item.isDirectory() &&
      !['docs/public', 'docs/.vitepress/cache', 'docs/.vitepress/dist', 'docs/.vitepress/.temp'].includes(
        path,
      )
    ) {
      yield* files(path)
    }
  }
}

function validLink(value) {
  const url = value.match(/^\[[^\]]+\]\(<(https?:\/\/[^<>\s]+)>\)$/)?.[1]
  return url && URL.canParse(url)
}

function parse(file) {
  let section = ''
  let hasHeader = false
  let count = 0
  for (const [i, line] of read(file).split(/\r?\n/).entries()) {
    const where = file + ':' + (i + 1)
    if (line.startsWith('## ')) {
      section = line.slice(3).trim()
      hasHeader = false
    }
    if (!line.startsWith('|')) continue
    const cells = line
      .slice(1, -1)
      .split(/(?<!\\)\|/)
      .map((s) => s.trim())
    if (cells.length === 6 && cells.every((v, j) => v === columns[j])) {
      hasHeader = true
      continue
    }
    if (cells.length === 6 && cells.every((v) => /^:?-{3,}:?$/.test(v))) continue
    const [local, type, , , page, source] = cells
    if (
      !section ||
      !hasHeader ||
      !line.endsWith('|') ||
      cells.length !== 6 ||
      cells.includes('') ||
      !/^`docs\/public\/images\/[^`]+`$/.test(local)
    ) {
      errors.push(where + ' 请核对二级标题、表头、本地路径及六列内容')
      continue
    }
    const path = local.slice(1, -1)
    if ((page !== '—' && !validLink(page)) || !validLink(source)) errors.push(where + ' 来源链接格式错误')
    if (entries.has(path))
      errors.push(where + ' 路径重复 ' + path + '，已有记录在 ' + entries.get(path).where)
    entries.set(path, { where, section, type, file })
    count++
  }
  if (!count) errors.push(file + ' 未找到素材记录')
  const [area, brand] = file.slice(ledger.length + 1).split('/')
  const key = area === '品牌知识' ? brand : area
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push({ file, count })
}

for (const file of [...files(ledger)].sort()) {
  if (file.endsWith('.md') && file !== index && file !== gaps) parse(file)
}
const disk = new Set(
  [...files(images)].filter((file) => /\.(png|jpe?g|webp|gif|svg|avif|bmp|ico|tiff?|heic|jxl)$/i.test(file)),
)
for (const path of disk) if (!entries.has(path)) errors.push('未登记 ' + path)
for (const [path, item] of entries) if (!disk.has(path)) errors.push(item.where + ' 文件不存在 ' + path)

// Some Vue components resolve bare filenames relative to a shared image directory.
const references = new Set()
for (const file of files('docs')) {
  if (!/\.(md|vue|[cm]?[jt]sx?|s?css|html)$/i.test(file)) continue
  const source = read(file)
  // WatchBrief and the catalog both take the first Markdown image.
  if (/^docs\/brands\/[^/]+\/(?!comparisons\/)[^/]+\/[^/]+\.md$/.test(file)) {
    const cover = source.match(/^!\[.*?\]\((\/images\/[^)]+)\)/m)?.[1]
    if (!cover || entries.get('docs/public' + cover)?.type !== '正面') {
      errors.push(file + ' 首图须使用登记为「正面」的完整单表照片，请核对图片和图注 ' + (cover ?? ''))
    }
  }
  for (const match of source.matchAll(
    /(?:^|[\s"'`(=\[])((?:\/images\/)?[^\s"'`()?#<>]+?\.(?:png|jpe?g|webp|gif|svg|avif|bmp|ico))(?=$|[\s"'`)#?\]])/gim,
  )) {
    references.add(match[1])
  }
}
const unused = [...disk]
  .filter((path) => !references.has(path.slice('docs/public'.length)) && !references.has(basename(path)))
  .sort()

const link = (file) => './' + relative(ledger, file).replaceAll('\\', '/').replaceAll(' ', '%20')
const sum = (rows) => rows.reduce((total, row) => total + row.count, 0)
const intro = read(index).replaceAll('\r\n', '\n').split(marker)
if (intro.length !== 2) errors.push(index + ' 需要一个生成分隔标记')
const toc = [
  intro[0] + marker,
  '',
  '## 栏目索引',
  '',
  '共 **' + disk.size + ' 张**，按本地文件路径计数。',
  '',
  '| 栏目 | 图片数 | 来源文件 |',
  '| --- | ---: | --- |',
]
for (const [group, rows] of [...groups].sort()) {
  const links = rows.map(
    ({ file, count }) => '[' + basename(file, '.md') + '（' + count + '）](' + link(file) + ')',
  )
  toc.push('| ' + group + ' | ' + sum(rows) + ' | ' + links.join(' · ') + ' |')
}
toc.push('', '## 引用待核对', '')
if (!unused.length) toc.push('暂未发现未引用的图片。')
for (const path of unused) {
  const item = entries.get(path)
  if (item) toc.push('- [`' + path + '`](' + link(item.file) + ')')
  console.warn('疑似未引用 ' + path)
}

const views = ['正面', '侧面', '背面', '表扣', '微距']
const report = [
  '# 百达翡丽型号素材缺口',
  '',
  '[返回总索引](./README.md)',
  '',
  '由 `npm run assets:sync` 根据型号篇章和来源表生成。按基础型号汇总各配置，点击型号可查对应来源。表扣演变中的同型号照片也计入。',
  '',
  '数字是该类型已登记的图片数，**待补** 表示该类尚无登记。侧面含斜侧和表冠，背面含密底与背透。拆出的机芯、夜光、表带等独立类别不替代这五种视图。缺口用于选图，不能据此判断具体配置是否齐全。',
  '',
]
const pp = '品牌知识/百达翡丽/'
const catalog = [...entries.values()].filter((item) => item.file.includes('/' + pp))
const ppPages = 'docs/brands/patek-philippe'
const seriesNames = [...new Set(catalog.map((item) => basename(item.file, '.md')))].sort()
for (const series of seriesNames) {
  const dir = ppPages + '/' + series.toLowerCase()
  if (!existsSync(join(root, dir))) continue
  const page = ledger + '/' + pp + series + '.md'
  const models = [...files(dir)]
    .filter((path) => /\/\d+\.md$/.test(path))
    .map((path) => basename(path, '.md'))
    .sort()
  if (!models.length) continue
  report.push(
    '## ' + series,
    '',
    '| 型号 | ' + views.join(' | ') + ' |',
    '| --- | --- | --- | --- | --- | --- |',
  )
  for (const id of models) {
    const rows = catalog.filter(
      (item) => item.section === 'Ref. ' + id && (item.file === page || item.file.endsWith('/表扣演变.md')),
    )
    const cells = views.map((type) => rows.filter((r) => r.type === type).length || '待补')
    const label = rows.some((r) => r.file === page) ? '[' + id + '](' + link(page) + '#ref-' + id + ')' : id
    report.push('| ' + label + ' | ' + cells.join(' | ') + ' |')
  }
  report.push('')
}
if (!errors.length) {
  for (const [file, lines] of [
    [index, toc],
    [gaps, report],
  ]) {
    const content = lines.join('\n').trimEnd() + '\n'
    if (sync) writeFileSync(join(root, file), content)
    else if (!existsSync(join(root, file)) || read(file).replaceAll('\r\n', '\n') !== content)
      errors.push(file + ' 已过期，请运行 npm run assets:sync')
  }
}
for (const message of errors) console.error(message)
if (errors.length) process.exitCode = 1
console.log(
  '图片 ' +
    disk.size +
    ' 张，登记 ' +
    entries.size +
    ' 条，待核对引用 ' +
    unused.length +
    ' 张，错误 ' +
    errors.length +
    ' 项。',
)
