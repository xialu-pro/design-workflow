#!/usr/bin/env node
/**
 * check-html.mjs — OpenDesign 设计原型产物 · 静态白名单校验
 *
 * 定位：SKILL.md 第六步 / 第八步「机器校验先行」的执行体。生成或修改产物后必跑，
 * error 级违规非零退出，修完重跑到全绿才允许交付；warn 级只提示、不影响退出码。
 *
 * 用法：
 *   node scripts/check-html.mjs <file.html> [file2.html ...] [--json]
 *
 * 校验项（error 级）：
 *   E1 圆角白名单外直值——档位圆角必须写 var(--o-radius_*) / var(--o-radius_control-*)，
 *      直值仅允许组件文档明示的形状语义特例（胶囊 100px、Tab 指示器 9px、
 *      圆形 50%、0）；8px 降为 warn（仅 dialog ≤600 档直值特例与半屏弹窗顶圆角允许）。
 *   E2 弹窗面板宽度写死 px——dialog.md Part B 五档表：宽度挂 var(--o-r-grid-N)，「全页面」写 100%。
 *   E3 弹窗操作区按钮非 o-button / o-textbtn 类名——dialog.md 容器组件组合规则（宿主条款）。
 *   E4 :root 之外的颜色硬编码（#hex / rgb() / rgba() / hsl()）——SKILL.md「HTML 生成规范」：
 *      颜色一律 var(--o-color-*)；蒙层直值 rgba(0,0,0,0.4) 与含 var(--o-*) 的斜杠写法为例外。
 *   E5 内联 style="..."——SKILL.md「HTML 生成规范」：禁止内联样式（极特殊动态值除外并注释）。
 * 校验项（warn 级，供目检对照）：
 *   W1 蒙层 0.4 缺失——文件含 o-dialog-layer（模态）但找不到黑 @ 0.4 蒙层写法。
 *   W2 字号 / 行高 / 间距直值清单——直值多为楼层模板已确认断点特例，须逐项对照规格表确认。
 *
 * 边界（静态校验拦不到的，由渲染探针断言承担）：真实组件的默认值可以与设计规范不一致
 * （例：真实 OButton large 档默认圆角 control-s，规范要求 100px 胶囊），组件默认值不写在
 * 产物里、静态扫描不可见——此类项必须在有浏览器能力时用 getBoundingClientRect 实测
 * 对照规格提取表（见 SKILL.md 第六步「渲染验证」）。
 *
 * 校验对象是生成产物页面；references/examples/ 下的验收页是规范演示载体（含刻意直值折算，
 * 见 CHANGELOG 展台说明），不作为本脚本的校验对象。
 *
 * 零依赖：Node ≥ 18 直接运行；不做完整 CSS AST 解析，<style> 块切分 + 花括号配对扫描。
 */

import { readFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { argv, exit } from 'node:process'

// ---------------------------------------------------------------------------
// 行号映射：文本偏移 → 行号（1 起）
// ---------------------------------------------------------------------------

/** 预计算每个换行符的偏移，供 offset → 行号二分查找。 */
class LineMap {
  constructor(text) {
    this.breaks = [0]
    for (let i = 0; i < text.length; i++) if (text.charCodeAt(i) === 10) this.breaks.push(i + 1)
    this.length = text.length
  }

  lineOf(offset) {
    let lo = 0
    let hi = this.breaks.length - 1
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1
      if (this.breaks[mid] <= offset) lo = mid
      else hi = mid - 1
    }
    return lo + 1
  }
}

// ---------------------------------------------------------------------------
// <style> 块与 <script> 块定位
// ---------------------------------------------------------------------------

/** 收集 [start, end) 偏移区间：tagName 块（如 style / script）的内文区间。 */
function collectBlockRanges(text, tagName) {
  const ranges = []
  const open = new RegExp(`<${tagName}\\b[^>]*>`, 'gi')
  const close = new RegExp(`</${tagName}\\s*>`, 'gi')
  let m
  while ((m = open.exec(text)) !== null) {
    close.lastIndex = m.index + m[0].length
    const c = close.exec(text)
    const end = c !== null ? c.index : text.length
    ranges.push([m.index + m[0].length, end])
    open.lastIndex = end
  }
  return ranges
}

const inRanges = (ranges, offset) => ranges.some(([a, b]) => offset >= a && offset < b)

/** 把 CSS 文本中的 /* … *\/ 注释替换为等长空格（保留换行），行号不错位。 */
function stripCssComments(text) {
  return text.replace(/\/\*[\s\S]*?\*\//g, (s) => s.replace(/[^\n]/g, ' '))
}

// ---------------------------------------------------------------------------
// CSS 规则切分：花括号配对 + 嵌套递归，产出叶子规则（选择器路径 + 声明）
// ---------------------------------------------------------------------------

/** 叶子规则：selectorPath（外层 @media 等）、selector、decls[{prop, value, line}]。 */
function splitCssRules(css, lineMap, baseOffset = 0, path = [], out = []) {
  let pos = 0
  while (pos < css.length) {
    const open = css.indexOf('{', pos)
    if (open === -1) break
    const selector = css.slice(pos, open).replace(/[\s;]+$/, '').trim()
    // 找配对右括号（注释已剥离，字符串里带花括号的场景本仓产物不出现，不处理）
    let depth = 1
    let i = open + 1
    while (i < css.length && depth > 0) {
      const ch = css.charCodeAt(i)
      if (ch === 123) depth++
      else if (ch === 125) depth--
      i++
    }
    const body = css.slice(open + 1, i - 1)
    if (body.includes('{')) {
      splitCssRules(body, lineMap, baseOffset + open + 1, [...path, selector], out)
    } else {
      const decls = []
      const declRe = /([-a-zA-Z_][-a-zA-Z0-9_]*)\s*:\s*([^;]+)/g
      let d
      while ((d = declRe.exec(body)) !== null) {
        decls.push({ prop: d[1].toLowerCase(), value: d[2].trim(), line: lineMap.lineOf(baseOffset + open + 1 + d.index) })
      }
      if (decls.length > 0) out.push({ path, selector, decls, line: lineMap.lineOf(baseOffset + open) })
    }
    pos = i
  }
  return out
}

/** 选择器是否含目标片段（逗号分隔的多选择器逐段测试）。 */
function selectorHas(selector, re) {
  return selector.split(',').some((part) => re.test(part.trim()))
}

// ---------------------------------------------------------------------------
// 判定常量（与规范出处一一对应）
// ---------------------------------------------------------------------------

/** E1 圆角直值白名单：组件文档明示的形状语义特例。 */
const RADIUS_DIRECT_OK = new Set(['100px', '9px', '50%', '0', '0px'])
/** W1 级圆角：仅特定场景允许的直值，报 warn 请人工确认。 */
const RADIUS_DIRECT_WARN = new Set(['8px'])

const PANEL_SELECTOR_RE = /^\.o-dialog(?:--[\w-]+)?$/
const COLOR_LITERAL_RE = /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(/
const MASK_OK_RE = /rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0?\.4\s*\)/
const CENSUS_PROPS = new Set(['font-size', 'line-height', 'padding', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'margin', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'gap'])

const SOURCES = {
  radius: '规范出处：SKILL.md「HTML 生成规范」圆角行 / hard-constraints §3；直值仅限组件文档明示特例（button.md 胶囊 100px；tab.md 指示器 9px；圆形 50%）',
  dialogWidth: '规范出处：components/dialog.md Part B「五档响应式规则表 · 栅格与 Token 落地」——宽度写 var(--o-r-grid-N)，「全页面」写 100%，禁止写死 px',
  dialogButton: '规范出处：components/dialog.md「组合搭配 · 容器组件组合规则（宿主条款）」——操作区按钮一律 OButton（o-button 系类名）；≤600 文本按钮页脚用 o-textbtn',
  color: '规范出处：SKILL.md「HTML 生成规范」颜色行——颜色一律 var(--o-color-*) 语义 Token，禁止 #hex / rgb() 硬编码（蒙层直值 rgba(0,0,0,0.4) 例外）',
  inlineStyle: '规范出处：SKILL.md「HTML 生成规范」——禁止内联 style="..."（极特殊动态值除外并注释）',
  mask: '规范出处：components/dialog.md Part B 布局规格「蒙层」——rgba(0,0,0,0.4) 直值（或 rgb(var(--o-grey-14) / 0.4) 等价写法），两主题一致',
  census: '提示：直值须逐项对照组件规格表确认是否文档明示（楼层模板已确认断点特例除外）——规格提取表里有出处的才算合规',
}

// ---------------------------------------------------------------------------
// 单文件校验
// ---------------------------------------------------------------------------

export function checkHtml(file, text) {
  const problems = []
  const add = (severity, line, rule, message, source) => problems.push({ file, severity, line, rule, message, source })
  const lineMap = new LineMap(text)
  const styleRanges = collectBlockRanges(text, 'style')
  const scriptRanges = collectBlockRanges(text, 'script')

  // --- E5 内联 style（HTML 区扫描，跳过 script 块） ---
  const styleAttrRe = /\bstyle\s*=\s*(["'])/g
  let m
  while ((m = styleAttrRe.exec(text)) !== null) {
    if (inRanges(scriptRanges, m.index)) continue
    if (inRanges(styleRanges, m.index)) continue
    add('error', lineMap.lineOf(m.index), 'E5', '内联 style="..."', SOURCES.inlineStyle)
  }

  // --- CSS 规则（E1 / E2 / E4 / W2） ---
  for (const [start, end] of styleRanges) {
    const css = stripCssComments(text.slice(start, end))
    const rules = splitCssRules(css, lineMap, start)
    const census = new Map()
    for (const rule of rules) {
      const pathText = [...rule.path, rule.selector].join(' ')
      const isRoot = /:root\b/.test(pathText)
      const isPanel = selectorHas(rule.selector, PANEL_SELECTOR_RE)
      for (const { prop, value, line } of rule.decls) {
        // E1 圆角白名单
        if (prop === 'border-radius') {
          const tokens = value.split(/\s+/).filter((t) => t.length > 0)
          for (const t of tokens) {
            if (/^var\(--o-radius/.test(t)) continue
            if (RADIUS_DIRECT_OK.has(t)) continue
            if (RADIUS_DIRECT_WARN.has(t)) {
              add('warn', line, 'E1', `border-radius: ${value}（8px 仅 dialog ≤600 档直值特例 / 半屏弹窗顶圆角允许，请确认场景）`, SOURCES.radius)
              break
            }
            add('error', line, 'E1', `border-radius: ${value}——档位圆角禁止写死直值，写 var(--o-radius_*) / var(--o-radius_control-*)`, SOURCES.radius)
            break
          }
          continue
        }
        // E2 弹窗面板宽度
        if (isPanel && prop === 'width' && /\d+(\.\d+)?px/.test(value)) {
          add('error', line, 'E2', `.o-dialog width: ${value}——弹窗面板宽度挂靠栅格，写 var(--o-r-grid-N)（全页面形态写 100%）`, SOURCES.dialogWidth)
          continue
        }
        // E4 颜色硬编码（:root 内的 Token 翻译源除外；含 var(--o-*) 的斜杠写法除外；蒙层直值例外）
        const v = value.replace(/url\([^)]*\)/g, '')
        if (!isRoot && COLOR_LITERAL_RE.test(v)) {
          if (v.includes('var(--o-')) continue
          if (MASK_OK_RE.test(v)) continue
          add('error', line, 'E4', `${prop}: ${value}——:root 之外禁止颜色硬编码，改用 var(--o-color-*) 语义 Token`, SOURCES.color)
          continue
        }
        // W2 直值清单（字号 / 行高 / 间距）
        if (!isRoot && CENSUS_PROPS.has(prop) && /\d+(\.\d+)?px/.test(v) && !v.includes('var(')) {
          const key = `${prop}: ${value}`
          const hit = census.get(key)
          if (hit === undefined) census.set(key, { count: 1, line })
          else hit.count++
        }
      }
    }
    for (const [key, { count, line }] of census) {
      add('warn', line, 'W2', `${key} ×${count}——直值须对照规格提取表出处确认`, SOURCES.census)
    }
  }

  // --- E3 弹窗操作区按钮类名（HTML 区扫描） ---
  const htmlText = text.replace(/<script\b[\s\S]*?<\/script\s*>/g, (s) => s.replace(/[^\n]/g, ' '))
  const footerRe = /class="[^"]*o-dialog__footer[^"]*"[\s\S]*?<\/div>/g
  let f
  while ((f = footerRe.exec(htmlText)) !== null) {
    const seg = f[0]
    const segLine = lineMap.lineOf(f.index)
    const btnRe = /<button\b[^>]*>/g
    let b
    while ((b = btnRe.exec(seg)) !== null) {
      const cls = /class\s*=\s*"([^"]*)"/.exec(b[0])
      if (cls === null || !/\bo-button\b|\bo-textbtn\b/.test(cls[1])) {
        add('error', lineMap.lineOf(f.index + b.index), 'E3', '弹窗操作区按钮未用 o-button / o-textbtn 类名（禁止宿主内自绘按钮）', SOURCES.dialogButton)
      }
    }
    void segLine
  }

  // --- W1 模态蒙层 ---
  if (/class="[^"]*o-dialog-layer/.test(htmlText) && !MASK_OK_RE.test(text) && !/grey-14\)\s*\/\s*\.?4/.test(text)) {
    add('warn', 1, 'W1', '文件含模态弹窗（o-dialog-layer）但未找到黑 @ 0.4 蒙层写法', SOURCES.mask)
  }

  return problems
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

function main(args) {
  const json = args.includes('--json')
  const files = args.filter((a) => !a.startsWith('--'))
  if (files.length === 0) {
    process.stderr.write('用法：node scripts/check-html.mjs <file.html> [file2.html ...] [--json]\n')
    exit(1)
  }
  const all = []
  const unreadable = []
  for (const file of files) {
    try {
      all.push(...checkHtml(file, readFileSync(file, 'utf8')))
    } catch (error) {
      unreadable.push({ file, message: String(error) })
    }
  }
  const errors = all.filter((p) => p.severity === 'error')
  const warns = all.filter((p) => p.severity === 'warn')
  if (json) {
    process.stdout.write(`${JSON.stringify({ files, problems: all, unreadable, errors: errors.length, warns: warns.length, pass: errors.length === 0 && unreadable.length === 0 }, null, 2)}\n`)
  } else {
    for (const p of all) {
      const mark = p.severity === 'error' ? '✗' : '⚠'
      process.stdout.write(`${mark} ${relative(process.cwd(), resolve(p.file)) || p.file}:${p.line}  [${p.rule}] ${p.message}\n    ${p.source}\n`)
    }
    for (const u of unreadable) process.stdout.write(`✗ ${u.file} 不可读：${u.message}\n`)
    process.stdout.write(`\n统计：error ${errors.length} · warn ${warns.length}${errors.length === 0 && unreadable.length === 0 ? ' → 通过' : ' → 不通过（error 须修完重跑）'}\n`)
  }
  exit(errors.length === 0 && unreadable.length === 0 ? 0 : 1)
}

main(argv.slice(2))
