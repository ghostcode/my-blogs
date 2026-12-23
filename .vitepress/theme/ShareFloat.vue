<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute, useData } from 'vitepress'
import QRCode from 'qrcode'

const route = useRoute()
const { page, site } = useData()

// 只在文章详情页显示（排除首页、归档页、分类页、专题页）
const isArticle = computed(() => {
  const p = route.path
  if (p === '/' || p === '/posts/' || p.startsWith('/categories/') || p.startsWith('/topics/')) return false
  return p.startsWith('/posts/') || p.startsWith('/pages/')
})

const showPanel = ref(false)
const showModal = ref(false)
const generating = ref(false)
const cardDataUrl = ref('')
const toastMsg = ref('')
const summary = ref('')
const isMobile = ref(false)
const isWeChat = ref(false)
const canCopyImage = ref(false)
const canDownload = ref(false)
let toastTimer = 0

const title = computed(() => page.value.title || site.value.title)
const date = computed(() => {
  const d = page.value.frontmatter.date
  return d ? String(d).slice(0, 10) : ''
})

onMounted(() => {
  const fm = page.value.frontmatter
  if (fm.description) {
    summary.value = String(fm.description)
  } else {
    const el = document.querySelector('.vp-doc p')
    summary.value = el?.textContent?.trim().slice(0, 120) || ''
  }

  const ua = navigator.userAgent
  isMobile.value = /Android|iPhone|iPad|iPod|Mobile/i.test(ua)
  isWeChat.value = /MicroMessenger/i.test(ua)
  // 微信内置浏览器直接隐藏「复制图片」按钮（即使 API 存在也常写入失败或无法被微信粘贴识别）
  canCopyImage.value =
    !isWeChat.value &&
    window.isSecureContext &&
    typeof ClipboardItem !== 'undefined' &&
    !!navigator.clipboard?.write
  // iOS Safari / 微信内置浏览器对 <a download> 支持不稳定，统一走长按保存
  canDownload.value =
    !isWeChat.value &&
    !/iPhone|iPad|iPod/i.test(ua) &&
    'download' in document.createElement('a')
})

function togglePanel() {
  showPanel.value = !showPanel.value
}

function showToast(msg: string) {
  toastMsg.value = msg
  window.clearTimeout(toastTimer)
  toastTimer = window.setTimeout(() => (toastMsg.value = ''), 2000)
}

async function copyLink() {
  const url = window.location.href.split('#')[0]
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(url)
    } else {
      const ta = document.createElement('textarea')
      ta.value = url
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    showToast('链接已复制')
  } catch {
    showToast('复制失败，请手动复制地址栏链接')
  }
  showPanel.value = false
}

/** 把文本切成 token：连续的英文/数字作为一个整体，中文逐字，避免拆断英文单词 */
function tokenize(text: string): string[] {
  const tokens: string[] = []
  const re = /[A-Za-z0-9][A-Za-z0-9._+\-/]*|\s+|[\s\S]/g
  let m: RegExpExecArray | null
  while ((m = re.exec(text)) !== null) tokens.push(m[0])
  return tokens
}

/** 按 token 宽度自动换行，超出最大行数时末尾加省略号 */
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const tokens = tokenize(text)
  const lines: string[] = []
  let current = ''
  let truncated = false
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    const test = current + token
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current)
      current = /^\s+$/.test(token) ? '' : token
      if (lines.length === maxLines) {
        truncated = i < tokens.length - 1
        break
      }
    } else {
      current = test
    }
  }
  if (current && lines.length < maxLines) lines.push(current)
  if (truncated && lines.length) {
    let last = lines[lines.length - 1]
    while (ctx.measureText(last + '…').width > maxWidth && last.length > 0) {
      last = last.slice(0, -1)
    }
    lines[lines.length - 1] = last + '…'
  }
  return lines
}

/** 圆角矩形路径（兼容不支持 ctx.roundRect 的浏览器） */
function roundRectPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

/** 读取文章正文首图（仅同源，避免 canvas 跨域污染） */
async function loadArticleCover(): Promise<HTMLImageElement | null> {
  const el = document.querySelector('.vp-doc img') as HTMLImageElement | null
  const src = el?.currentSrc || el?.src || ''
  if (!src) return null
  try {
    if (new URL(src, location.href).origin !== location.origin) return null
  } catch {
    return null
  }
  return new Promise(resolve => {
    const img = new Image()
    const timer = window.setTimeout(() => resolve(null), 4000)
    img.onload = () => { window.clearTimeout(timer); resolve(img) }
    img.onerror = () => { window.clearTimeout(timer); resolve(null) }
    img.src = src
  })
}

async function generateCard() {
  showPanel.value = false
  showModal.value = true
  generating.value = true
  cardDataUrl.value = ''

  try {
    const url = window.location.href.split('#')[0]
    const qrDataUrl = await QRCode.toDataURL(url, {
      width: 240,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#1e3a5f', light: '#ffffff' }
    })

    const W = 750
    const H = 1000
    const canvas = document.createElement('canvas')
    canvas.width = W
    canvas.height = H
    const ctx = canvas.getContext('2d')!

    // 背景渐变
    const grad = ctx.createLinearGradient(0, 0, W, H)
    grad.addColorStop(0, '#1e3a5f')
    grad.addColorStop(1, '#0f172a')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, W, H)

    // 装饰圆
    ctx.beginPath()
    ctx.arc(700, 60, 190, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(96, 165, 250, 0.08)'
    ctx.fill()
    ctx.beginPath()
    ctx.arc(50, 960, 150, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(96, 165, 250, 0.05)'
    ctx.fill()

    // 站点名
    ctx.fillStyle = 'rgba(191, 219, 254, 0.9)'
    ctx.font = '24px "Microsoft YaHei", "PingFang SC", sans-serif'
    ctx.fillText(site.value.title, 60, 96)
    ctx.fillStyle = 'rgba(96, 165, 250, 0.7)'
    ctx.fillRect(60, 116, 48, 3)

    // 文章首图（同源；加载失败则退化为无图版式）
    const coverImg = await loadArticleCover()

    // 标题（有首图时压缩到 3 行，为 16:9 配图让出空间）
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 42px "Microsoft YaHei", "PingFang SC", sans-serif'
    const titleLines = wrapText(ctx, title.value, 630, coverImg ? 3 : 5)
    titleLines.forEach((line, i) => ctx.fillText(line, 60, (coverImg ? 190 : 200) + i * (coverImg ? 52 : 56)))

    // 摘要
    const summaryY = (coverImg ? 190 : 200) + titleLines.length * (coverImg ? 52 : 56) + (coverImg ? 14 : 16)
    ctx.fillStyle = 'rgba(203, 213, 225, 0.88)'
    ctx.font = '21px "Microsoft YaHei", "PingFang SC", sans-serif'
    const summaryLines = wrapText(ctx, summary.value || '前端黑板报 · 记录技术与思考', 630, coverImg ? 2 : 4)
    summaryLines.forEach((line, i) => ctx.fillText(line, 60, summaryY + i * 34))

    // 首图：cover 居中裁切（接近 16:9）+ 圆角边框
    if (coverImg && coverImg.naturalWidth && coverImg.naturalHeight) {
      const imgX = 60
      const imgY = 425
      const imgW = 630
      const imgH = 345
      ctx.save()
      roundRectPath(ctx, imgX, imgY, imgW, imgH, 12)
      ctx.clip()
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)'
      ctx.fillRect(imgX, imgY, imgW, imgH)
      // contain 完整显示，避免裁掉概念图里的标题与标注
      const pad = 8
      const availW = imgW - pad * 2
      const availH = imgH - pad * 2
      const scale = Math.min(availW / coverImg.naturalWidth, availH / coverImg.naturalHeight)
      const dw = coverImg.naturalWidth * scale
      const dh = coverImg.naturalHeight * scale
      ctx.drawImage(coverImg, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh)
      ctx.restore()
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)'
      ctx.lineWidth = 1
      roundRectPath(ctx, imgX, imgY, imgW, imgH, 12)
      ctx.stroke()
    }

    // 底部分割线
    ctx.fillStyle = 'rgba(148, 163, 184, 0.25)'
    ctx.fillRect(60, 806, 630, 1)

    // 日期
    if (date.value) {
      ctx.fillStyle = 'rgba(148, 163, 184, 0.85)'
      ctx.font = '20px "Microsoft YaHei", sans-serif'
      ctx.fillText(date.value, 60, 856)
    }

    // 扫码提示
    ctx.fillStyle = 'rgba(203, 213, 225, 0.9)'
    ctx.font = '20px "Microsoft YaHei", sans-serif'
    ctx.fillText('扫码阅读原文', 60, 928)

    // 二维码白底 + 二维码
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(490, 780, 200, 200)
    const qrImg = new Image()
    qrImg.src = qrDataUrl
    await new Promise<void>(resolve => {
      qrImg.onload = () => resolve()
      qrImg.onerror = () => resolve()
    })
    ctx.drawImage(qrImg, 500, 790, 180, 180)

    cardDataUrl.value = canvas.toDataURL('image/png')
  } catch (err) {
    console.error('[ShareFloat] 生成卡片失败', err)
    showToast('生成失败，请重试')
    showModal.value = false
  } finally {
    generating.value = false
  }
}

/** 把 dataURL 转成 Blob */
function dataUrlToBlob(dataUrl: string): Blob {
  const [head, body] = dataUrl.split(',')
  const mime = head.match(/:(.*?);/)?.[1] || 'image/png'
  const bytes = atob(body)
  const arr = new Uint8Array(bytes.length)
  for (let i = 0; i < bytes.length; i++) arr[i] = bytes.charCodeAt(i)
  return new Blob([arr], { type: mime })
}

async function copyCard() {
  if (!cardDataUrl.value) return
  if (!canCopyImage.value) {
    showToast('当前浏览器不支持复制图片，请长按上方图片保存')
    return
  }
  try {
    const blob = dataUrlToBlob(cardDataUrl.value)
    await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
    showToast('卡片已复制，可直接粘贴')
  } catch (err) {
    console.error('[ShareFloat] 复制卡片失败', err)
    showToast('复制失败，请长按上方图片保存')
  }
}

function downloadCard() {
  if (!cardDataUrl.value) return
  if (!canDownload.value) {
    showToast(isWeChat.value ? '长按上方图片即可转发或保存' : '请长按上方图片保存到相册')
    return
  }
  const url = URL.createObjectURL(dataUrlToBlob(cardDataUrl.value))
  const a = document.createElement('a')
  a.href = url
  a.download = `${title.value.replace(/[\\/:*?"<>|]/g, '_')}.png`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  window.setTimeout(() => URL.revokeObjectURL(url), 10000)
  showToast('卡片已下载')
}
</script>

<template>
  <div v-if="isArticle" class="share-root">
    <!-- 点击外部关闭面板 -->
    <div v-if="showPanel" class="share-panel-mask" @click="showPanel = false"></div>

    <div class="share-float">
      <button class="share-fab" :aria-label="showPanel ? '关闭分享' : '打开分享'" @click="togglePanel">
        <svg v-if="!showPanel" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div v-if="showPanel" class="share-panel">
        <div class="share-panel-title">分享这篇文章</div>
        <button class="share-option" @click="copyLink">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
          </svg>
          <span>复制链接</span>
        </button>
        <button class="share-option" @click="generateCard">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <span>生成卡片</span>
        </button>
      </div>
    </div>

    <!-- 卡片预览弹窗 -->
    <Teleport to="body">
      <div v-if="showModal" class="share-modal-overlay" @click.self="showModal = false">
        <div class="share-modal">
          <div class="modal-header">
            <span>分享卡片</span>
            <button class="modal-close" aria-label="关闭" @click="showModal = false">×</button>
          </div>
          <div class="modal-body">
            <div v-if="generating" class="card-loading">正在生成卡片…</div>
            <img v-else-if="cardDataUrl" :src="cardDataUrl" class="card-preview" alt="分享卡片预览" />
          </div>
          <div class="modal-footer">
            <p class="modal-tip">
              {{ isMobile ? '长按上方图片可保存 / 复制 / 转发到微信 · 二维码扫码打开文章' : '复制后可粘贴到微信/微博 · 二维码扫码打开文章' }}
            </p>
            <div class="card-actions">
              <button v-if="canCopyImage" class="card-btn card-btn-primary" :disabled="!cardDataUrl" @click="copyCard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                </svg>
                复制图片
              </button>
              <button class="card-btn" :class="canCopyImage ? 'card-btn-secondary' : 'card-btn-primary'" :disabled="!cardDataUrl" @click="downloadCard">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                {{ isWeChat ? '长按上图转发' : isMobile ? '保存图片' : '下载图片' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Teleport>

    <!-- 轻提示 -->
    <Teleport to="body">
      <Transition name="toast-fade">
        <div v-if="toastMsg" class="share-toast">{{ toastMsg }}</div>
      </Transition>
    </Teleport>
  </div>
</template>

<style scoped>
.share-float {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 100;
}
.share-panel-mask {
  position: fixed;
  inset: 0;
  z-index: 99;
}
.share-fab {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--vp-c-brand-1, #3b82f6);
  color: #fff;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.25);
  transition: transform 0.2s, box-shadow 0.2s;
}
.share-fab:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.32);
}
.share-fab svg { width: 22px; height: 22px; }
.share-panel {
  position: absolute;
  right: 0;
  bottom: 60px;
  width: 190px;
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.18);
  padding: 6px;
}
.share-panel-title {
  font-size: 12px;
  color: var(--vp-c-text-2);
  padding: 8px 10px 6px;
}
.share-option {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px;
  border: none;
  background: transparent;
  color: var(--vp-c-text-1);
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  text-align: left;
}
.share-option:hover { background: var(--vp-c-bg-soft); }
.share-option svg {
  width: 18px;
  height: 18px;
  color: var(--vp-c-brand-1, #3b82f6);
  flex-shrink: 0;
}

/* 弹窗 */
.share-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.share-modal {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  width: min(400px, 100%);
  max-height: 92vh;
  overflow: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);
}
.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  border-bottom: 1px solid var(--vp-c-divider);
  font-weight: 600;
  font-size: 16px;
}
.modal-close {
  background: none;
  border: none;
  font-size: 24px;
  line-height: 1;
  color: var(--vp-c-text-2);
  cursor: pointer;
}
.modal-body {
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 320px;
}
.card-loading { color: var(--vp-c-text-2); font-size: 14px; }
.card-preview {
  width: 100%;
  max-width: 260px;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  -webkit-touch-callout: default;
  user-select: auto;
}
.modal-footer { padding: 0 20px 20px; text-align: center; }
.modal-tip { font-size: 12px; color: var(--vp-c-text-2); margin: 0 0 12px; }
.card-actions {
  display: flex;
  gap: 10px;
}
.card-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 12px 10px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: opacity 0.2s, filter 0.2s;
}
.card-btn svg { width: 16px; height: 16px; flex-shrink: 0; }
.card-btn-primary {
  background: var(--vp-c-brand-1, #3b82f6);
  color: #fff;
  border: none;
}
.card-btn-primary:hover { filter: brightness(1.08); }
.card-btn-secondary {
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}
.card-btn-secondary:hover { filter: brightness(0.97); }
.card-btn:disabled { opacity: 0.5; cursor: not-allowed; }

/* 轻提示 */
.share-toast {
  position: fixed;
  left: 50%;
  bottom: 40px;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.82);
  color: #fff;
  padding: 10px 20px;
  border-radius: 20px;
  font-size: 14px;
  z-index: 400;
  white-space: nowrap;
}
.toast-fade-enter-active, .toast-fade-leave-active { transition: opacity 0.25s; }
.toast-fade-enter-from, .toast-fade-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .share-float { right: 16px; bottom: 16px; }
}
</style>
