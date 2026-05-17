/**
 * 贺彩AI版权字体 — 高级Canvas渲染引擎 v2
 * 对标XFUN：毛笔墨迹 · 飞白 · 印章 · 晕染 · 宣纸纹理
 */
// ──────────────── 工具函数 ────────────────

function extractFirstFontFamily(fontFamilyStr) {
  const match = fontFamilyStr.match(/'([^']+)'/)
  return match ? match[1] : fontFamilyStr.split(',')[0].replace(/['"\s]/g, '')
}

export async function ensureFontLoaded(fontFamily) {
  const primaryFont = extractFirstFontFamily(fontFamily)
  try {
    await document.fonts.load(`normal 120px ${primaryFont}`)
  } catch (e) {
    console.warn('字体加载失败，使用后备字体', primaryFont, e)
  }
}

function seededRandom(seed) {
  let s = seed
  return function () {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

// ──────────────── 宣纸纹理（升级版）────────────────

function drawRicePaper(ctx, W, H) {
  // 基底渐变
  const bgGrad = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.max(W, H) * 0.7)
  bgGrad.addColorStop(0, '#fdf8f0')
  bgGrad.addColorStop(0.6, '#f7f0e4')
  bgGrad.addColorStop(1, '#efe8d8')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, W, H)

  // 纤维纹理 — 细长线条模拟纸张纤维
  const rng = seededRandom(42)
  ctx.globalAlpha = 0.025
  for (let i = 0; i < 200; i++) {
    const x = rng() * W
    const y = rng() * H
    const len = rng() * 20 + 5
    const angle = rng() * Math.PI
    ctx.strokeStyle = rng() > 0.5 ? '#b5a088' : '#c4b096'
    ctx.lineWidth = rng() * 0.5 + 0.2
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len)
    ctx.stroke()
  }

  // 颗粒纹理
  ctx.globalAlpha = 0.02
  for (let i = 0; i < Math.floor(W * H / 150); i++) {
    const x = rng() * W
    const y = rng() * H
    const size = rng() * 2.5 + 0.3
    ctx.fillStyle = rng() > 0.4 ? '#8b7355' : '#a09070'
    ctx.beginPath()
    ctx.arc(x, y, size, 0, Math.PI * 2)
    ctx.fill()
  }

  // 古旧边缘暗角
  ctx.globalAlpha = 1
  const edgeGrad = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.7)
  edgeGrad.addColorStop(0, 'rgba(0,0,0,0)')
  edgeGrad.addColorStop(1, 'rgba(120,100,70,0.08)')
  ctx.fillStyle = edgeGrad
  ctx.fillRect(0, 0, W, H)

  // 边缘磨损
  ctx.globalAlpha = 0.04
  for (let i = 0; i < 80; i++) {
    const edge = Math.floor(rng() * 4) // 0上 1右 2下 3左
    let x, y
    if (edge === 0) { x = rng() * W; y = rng() * 30 }
    else if (edge === 1) { x = W - rng() * 30; y = rng() * H }
    else if (edge === 2) { x = rng() * W; y = H - rng() * 30 }
    else { x = rng() * 30; y = rng() * H }
    ctx.fillStyle = '#b5a088'
    ctx.fillRect(x, y, rng() * 8 + 2, rng() * 3 + 1)
  }
  ctx.globalAlpha = 1.0
}

// ──────────────── 米字格（升级版）────────────────

function drawMiGrid(ctx, W, H, cellSize = 120) {
  const cols = Math.ceil(W / cellSize)
  const rows = Math.ceil(H / cellSize)

  // 每个格子的外框
  ctx.strokeStyle = 'rgba(200,170,120,0.35)'
  ctx.lineWidth = 0.8
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.strokeRect(c * cellSize, r * cellSize, cellSize, cellSize)
    }
  }

  // 十字虚线
  ctx.strokeStyle = 'rgba(200,170,120,0.2)'
  ctx.lineWidth = 0.5
  ctx.setLineDash([6, 4])
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellSize
      const y = r * cellSize
      ctx.beginPath()
      ctx.moveTo(x + cellSize / 2, y)
      ctx.lineTo(x + cellSize / 2, y + cellSize)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(x, y + cellSize / 2)
      ctx.lineTo(x + cellSize, y + cellSize / 2)
      ctx.stroke()
    }
  }
  ctx.setLineDash([])

  // 对角线（更淡）
  ctx.strokeStyle = 'rgba(200,170,120,0.1)'
  ctx.lineWidth = 0.4
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellSize
      const y = r * cellSize
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x + cellSize, y + cellSize)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(x + cellSize, y)
      ctx.lineTo(x, y + cellSize)
      ctx.stroke()
    }
  }
}

// ──────────────── 墨迹晕染 ────────────────

function drawInkBleed(ctx, text, x, y, fontSize, fontFamily) {
  ctx.save()
  ctx.globalAlpha = 0.06
  ctx.font = `bold ${fontSize + 4}px '${extractFirstFontFamily(fontFamily)}'`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#2a1a0a'
  // 晕染层 — 略大略偏移
  ctx.fillText(text, x + 1.5, y + 1.5)
  ctx.globalAlpha = 0.03
  ctx.fillText(text, x - 1, y - 1)
  ctx.restore()
}

// ──────────────── 飞白效果（枯笔断墨）────────────────

function drawFeiBai(ctx, text, x, y, fontSize, fontFamily) {
  const rng = seededRandom(text.charCodeAt(0) * 100 + (text.charCodeAt(1) || 0))
  ctx.save()
  ctx.font = `${fontSize}px '${extractFirstFontFamily(fontFamily)}'`
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'rgba(30,20,10,0.7)'

  // 使用合成模式实现飞白
  ctx.globalCompositeOperation = 'destination-out'
  const strokes = Math.floor(fontSize * 0.8)
  for (let i = 0; i < strokes; i++) {
    const offsetY = (rng() - 0.5) * fontSize * 0.8
    const lineW = rng() * 2 + 0.5
    ctx.globalAlpha = rng() * 0.15 + 0.02
    ctx.fillStyle = 'rgba(0,0,0,1)'
    ctx.fillRect(x - fontSize * 0.6, y + offsetY, fontSize * 1.2, lineW)
  }
  ctx.restore()
}

// ──────────────── 印章 ────────────────

function drawSeal(ctx, text, W, H) {
  const sealSize = Math.min(W, H) * 0.1
  const sealX = W - sealSize - 30
  const sealY = H - sealSize - 30

  ctx.save()

  // 印章底色（朱红色 + 不均匀）
  ctx.globalAlpha = 0.75
  ctx.fillStyle = '#c23a2e'
  ctx.fillRect(sealX, sealY, sealSize, sealSize)

  // 印章边框
  ctx.globalAlpha = 0.85
  ctx.strokeStyle = '#a01010'
  ctx.lineWidth = 2.5
  ctx.strokeRect(sealX + 3, sealY + 3, sealSize - 6, sealSize - 6)

  // 印章内文字
  ctx.globalAlpha = 0.9
  ctx.fillStyle = '#fdf0d5'
  const sealFont = `bold ${sealSize * 0.35}px "STKaiti", "KaiTi", "FangSong", serif`
  ctx.font = sealFont
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // "贺彩" 两字竖排
  if (text.length >= 2) {
    const charH = sealSize * 0.38
    ctx.fillText(text[0], sealX + sealSize / 2, sealY + sealSize / 2 - charH / 2)
    ctx.fillText(text[1], sealX + sealSize / 2, sealY + sealSize / 2 + charH / 2)
  }

  // 磨损效果 — 随机擦除
  const rng = seededRandom(text.length * 37)
  ctx.globalCompositeOperation = 'destination-out'
  for (let i = 0; i < 30; i++) {
    const px = sealX + rng() * sealSize
    const py = sealY + rng() * sealSize
    ctx.globalAlpha = rng() * 0.3
    ctx.fillStyle = 'rgba(0,0,0,1)'
    ctx.fillRect(px, py, rng() * 3 + 1, rng() * 3 + 1)
  }

  ctx.restore()
}

// ──────────────── 书法体渲染 ────────────────

function renderCalligraphyText(ctx, text, x, y, fontSize, fontFamily, direction, W, H) {
  // 1. 墨迹晕染底层
  drawInkBleed(ctx, text, x, y, fontSize, fontFamily)

  // 2. 主文字 — 多层渲染
  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  // 底层阴影（墨迹厚重感）
  ctx.shadowColor = 'rgba(20,10,0,0.3)'
  ctx.shadowBlur = 6
  ctx.shadowOffsetX = 3
  ctx.shadowOffsetY = 3
  ctx.fillStyle = '#1a1008'
  const primaryFont = extractFirstFontFamily(fontFamily)
  ctx.font = `bold ${fontSize}px '${primaryFont}'`

  if (direction === 'vertical') {
    const charW = fontSize * 1.3
    const totalH = charW * text.length
    const startY = (H - totalH) / 2 + charW / 2
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], x, startY + i * charW)
    }
  } else {
    ctx.fillText(text, x, y)
  }

  // 中层 — 主墨色
  ctx.shadowColor = 'rgba(20,10,0,0.15)'
  ctx.shadowBlur = 2
  ctx.shadowOffsetX = 1
  ctx.shadowOffsetY = 1
  ctx.fillStyle = '#2a1a0a'

  if (direction === 'vertical') {
    const charW = fontSize * 1.3
    const totalH = charW * text.length
    const startY = (H - totalH) / 2 + charW / 2
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], x, startY + i * charW)
    }
  } else {
    ctx.fillText(text, x, y)
  }

  // 上层 — 高光（墨迹光泽）
  ctx.shadowColor = 'transparent'
  ctx.globalAlpha = 0.08
  ctx.fillStyle = '#6a5a3a'
  ctx.font = `bold ${fontSize - 1}px '${extractFirstFontFamily(fontFamily)}'`

  if (direction === 'vertical') {
    const charW = fontSize * 1.3
    const totalH = charW * text.length
    const startY = (H - totalH) / 2 + charW / 2
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], x - 1, startY + i * charW - 1)
    }
  } else {
    ctx.fillText(text, x - 1, y - 1)
  }

  ctx.restore()

  // 3. 飞白效果
  drawFeiBai(ctx, text, x, y, fontSize, fontFamily)

  // 4. 印章
  drawSeal(ctx, text, W, H)
}

// ──────────────── 现代体渲染 ────────────────

function renderModernText(ctx, text, x, y, fontSize, fontFamily, direction, W, H) {
  // 渐变背景
  const bgGrad = ctx.createLinearGradient(0, 0, W, H)
  bgGrad.addColorStop(0, '#0f0c29')
  bgGrad.addColorStop(0.5, '#302b63')
  bgGrad.addColorStop(1, '#24243e')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, W, H)

  // 装饰光晕
  ctx.save()
  ctx.globalAlpha = 0.15
  const glow = ctx.createRadialGradient(W * 0.3, H * 0.4, 0, W * 0.3, H * 0.4, W * 0.4)
  glow.addColorStop(0, '#7C3AED')
  glow.addColorStop(1, 'rgba(124,58,237,0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, W, H)
  ctx.restore()

  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${fontSize}px '${extractFirstFontFamily(fontFamily)}'`

  // 发光文字
  ctx.shadowColor = 'rgba(124,58,237,0.8)'
  ctx.shadowBlur = 30
  ctx.shadowOffsetX = 0
  ctx.shadowOffsetY = 0
  ctx.fillStyle = '#ffffff'

  if (direction === 'vertical') {
    const charW = fontSize * 1.3
    const totalH = charW * text.length
    const startY = (H - totalH) / 2 + charW / 2
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], W / 2, startY + i * charW)
    }
  } else {
    ctx.fillText(text, W / 2, H / 2)
  }

  // 第二层发光
  ctx.shadowBlur = 60
  ctx.globalAlpha = 0.3
  ctx.fillText(direction === 'vertical' ? text[0] : text, W / 2, H / 2)

  ctx.restore()
}

// ──────────────── 艺术体渲染 ────────────────

function renderArtisticText(ctx, text, x, y, fontSize, fontFamily, direction, W, H) {
  // 深色背景
  const bgGrad = ctx.createLinearGradient(0, 0, W, H)
  bgGrad.addColorStop(0, '#1a1a2e')
  bgGrad.addColorStop(1, '#16213e')
  ctx.fillStyle = bgGrad
  ctx.fillRect(0, 0, W, H)

  // 装饰粒子
  ctx.save()
  const rng = seededRandom(99)
  ctx.globalAlpha = 0.15
  for (let i = 0; i < 60; i++) {
    ctx.fillStyle = rng() > 0.5 ? '#f093fb' : '#f5576c'
    ctx.beginPath()
    ctx.arc(rng() * W, rng() * H, rng() * 3 + 0.5, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.restore()

  ctx.save()
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `bold ${fontSize}px '${extractFirstFontFamily(fontFamily)}'`

  // 彩虹渐变文字
  const textGrad = ctx.createLinearGradient(
    W * 0.2, H / 2 - fontSize,
    W * 0.8, H / 2 + fontSize
  )
  textGrad.addColorStop(0, '#f093fb')
  textGrad.addColorStop(0.25, '#f5576c')
  textGrad.addColorStop(0.5, '#fee140')
  textGrad.addColorStop(0.75, '#38ef7d')
  textGrad.addColorStop(1, '#667eea')

  ctx.fillStyle = textGrad
  ctx.shadowColor = 'rgba(240,147,251,0.5)'
  ctx.shadowBlur = 20

  if (direction === 'vertical') {
    const charW = fontSize * 1.3
    const totalH = charW * text.length
    const startY = (H - totalH) / 2 + charW / 2
    for (let i = 0; i < text.length; i++) {
      ctx.fillText(text[i], W / 2, startY + i * charW)
    }
  } else {
    ctx.fillText(text, W / 2, H / 2)
  }

  // 描边
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'
  ctx.lineWidth = 1
  ctx.strokeText(direction === 'vertical' ? text[0] : text, W / 2, H / 2)

  ctx.restore()
}

// ──────────────── 主渲染函数 ────────────────

// ──────────────── 版权水印 ────────────────

function drawCopyrightWatermark(ctx, W, H, ownerName) {
  if (!ownerName) return
  ctx.save()
  ctx.globalAlpha = 0.06
  ctx.font = '14px sans-serif'
  ctx.fillStyle = '#333'
  ctx.textAlign = 'right'
  ctx.textBaseline = 'bottom'
  ctx.fillText(`${ownerName} · AI版权字体`, W - 12, H - 8)
  ctx.restore()
}

// ──────────────── 主渲染函数 ────────────────

export async function renderText({
  text,
  fontFamily,
  direction = 'horizontal',
  effects = [],
  canvasWidth = 800,
  canvasHeight = 500,
  showGrid = false,
  fontSize: fontSizeParam,
  copyrightName = '',
}) {
  const canvas = document.createElement('canvas')
  const dpr = window.devicePixelRatio || 1
  canvas.width = canvasWidth * dpr
  canvas.height = canvasHeight * dpr
  const ctx = canvas.getContext('2d')
  ctx.scale(dpr, dpr)

  const isCalligraphy = effects.includes('书法体')
  const isArtistic = effects.includes('艺术体')
  const isModern = effects.includes('现代体')
  const W = canvasWidth
  const H = canvasHeight

  // 字体大小：优先使用传入值，否则自适应
  const fontSize = fontSizeParam || Math.min(140, Math.floor(W / (direction === 'vertical' ? text.length + 2 : text.length + 1)))

  await ensureFontLoaded(fontFamily)

  const centerX = W / 2
  const centerY = H / 2

  if (isCalligraphy) {
    drawRicePaper(ctx, W, H)
    if (showGrid) drawMiGrid(ctx, W, H, Math.min(W, H) / (text.length || 1))
    renderCalligraphyText(ctx, text, centerX, centerY, fontSize, fontFamily, direction, W, H)
  } else if (isModern) {
    renderModernText(ctx, text, centerX, centerY, fontSize, fontFamily, direction, W, H)
  } else if (isArtistic) {
    renderArtisticText(ctx, text, centerX, centerY, fontSize, fontFamily, direction, W, H)
  } else {
    drawRicePaper(ctx, W, H)
    renderCalligraphyText(ctx, text, centerX, centerY, fontSize, fontFamily, direction, W, H)
  }

  // 版权水印
  drawCopyrightWatermark(ctx, W, H, copyrightName)

  return canvas.toDataURL('image/png')
}

// ──────────────── AI生成（占位）────────────────

export async function generateAIFont({ text, fontFamily, direction = 'horizontal', style = 'calligraphy' }) {
  await new Promise((resolve) => setTimeout(resolve, 800))
  return { fontId: `ai-font-${Date.now()}`, fontFamily }
}

export function getFontList() {
  return []
}

export function getMockHistory() {
  return []
}
