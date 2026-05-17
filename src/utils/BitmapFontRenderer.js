/**
 * 贺彩AI字体 — 位图字体渲染器
 * 从sprite atlas + JSON索引渲染文字，绕开TTF矢量化质量损失
 */
class BitmapFontRenderer {
  constructor() {
    this.atlas = null
    this.index = null
    this.loaded = false
    this.loading = false
    this.loadPromise = null
  }

  /**
   * 加载atlas图片和索引JSON
   * @param {string} atlasUrl - sprite atlas PNG的URL
   * @param {string} indexUrl - JSON索引文件的URL
   */
  async load(atlasUrl, indexUrl) {
    if (this.loaded) return
    if (this.loading && this.loadPromise) return this.loadPromise

    this.loading = true
    this.loadPromise = (async () => {
      try {
        const [atlasImg, indexData] = await Promise.all([
          this._loadImage(atlasUrl),
          fetch(indexUrl).then(r => r.json()),
        ])
        this.atlas = atlasImg
        this.index = indexData
        this.loaded = true
        console.log(`[BitmapFont] 加载完成: ${indexData.totalChars} 字符, atlas ${atlasImg.width}x${atlasImg.height}`)
      } catch (e) {
        console.error('[BitmapFont] 加载失败:', e)
        throw e
      } finally {
        this.loading = false
      }
    })()

    return this.loadPromise
  }

  _loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = url
    })
  }

  /**
   * 检查某个字符是否在位图字体中
   */
  hasChar(char) {
    return this.loaded && this.index.chars[char] !== undefined
  }

  /**
   * 获取字符覆盖率统计
   */
  getCoverage(text) {
    if (!this.loaded) return { total: 0, covered: 0, missing: [] }
    let covered = 0
    const missing = []
    for (const ch of text) {
      if (this.index.chars[ch]) {
        covered++
      } else {
        missing.push(ch)
      }
    }
    return { total: text.length, covered, missing: [...new Set(missing)] }
  }

  /**
   * 在Canvas上渲染文字（横排）
   * @param {CanvasRenderingContext2D} ctx
   * @param {string} text - 要渲染的文字
   * @param {number} x - 起始X坐标
   * @param {number} y - 起始Y坐标
   * @param {number} fontSize - 字体大小
   * @param {object} opts - 选项 { color, fallbackFont, shadowColor, shadowBlur }
   */
  renderHorizontal(ctx, text, x, y, fontSize, opts = {}) {
    if (!this.loaded) return x

    const { color = '#1a1008', fallbackFont = 'serif', shadowColor, shadowBlur } = opts
    let curX = x
    const charSize = this.index.charSize

    for (const char of text) {
      const entry = this.index.chars[char]
      if (entry) {
        // 从atlas绘制
        if (shadowColor) {
          ctx.save()
          ctx.shadowColor = shadowColor
          ctx.shadowBlur = shadowBlur || 4
          ctx.shadowOffsetX = 2
          ctx.shadowOffsetY = 2
          ctx.drawImage(
            this.atlas,
            entry.x, entry.y, charSize, charSize,
            curX, y, fontSize, fontSize,
          )
          ctx.restore()
        }
        ctx.drawImage(
          this.atlas,
          entry.x, entry.y, charSize, charSize,
          curX, y, fontSize, fontSize,
        )
        curX += fontSize
      } else {
        // fallback到系统字体
        ctx.save()
        ctx.font = `${fontSize}px ${fallbackFont}`
        ctx.textBaseline = 'top'
        ctx.fillStyle = color
        if (shadowColor) {
          ctx.shadowColor = shadowColor
          ctx.shadowBlur = shadowBlur || 4
          ctx.shadowOffsetX = 2
          ctx.shadowOffsetY = 2
        }
        ctx.fillText(char, curX, y)
        ctx.restore()
        curX += fontSize
      }
    }

    return curX
  }

  /**
   * 在Canvas上渲染文字（竖排）
   */
  renderVertical(ctx, text, x, y, fontSize, opts = {}) {
    if (!this.loaded) return y

    const { color = '#1a1008', fallbackFont = 'serif', shadowColor, shadowBlur } = opts
    let curY = y
    const charSize = this.index.charSize
    const spacing = fontSize * 1.15 // 竖排字间距

    for (const char of text) {
      const entry = this.index.chars[char]
      if (entry) {
        if (shadowColor) {
          ctx.save()
          ctx.shadowColor = shadowColor
          ctx.shadowBlur = shadowBlur || 4
          ctx.shadowOffsetX = 2
          ctx.shadowOffsetY = 2
          ctx.drawImage(
            this.atlas,
            entry.x, entry.y, charSize, charSize,
            x, curY, fontSize, fontSize,
          )
          ctx.restore()
        }
        ctx.drawImage(
          this.atlas,
          entry.x, entry.y, charSize, charSize,
          x, curY, fontSize, fontSize,
        )
        curY += spacing
      } else {
        ctx.save()
        ctx.font = `${fontSize}px ${fallbackFont}`
        ctx.textBaseline = 'top'
        ctx.fillStyle = color
        if (shadowColor) {
          ctx.shadowColor = shadowColor
          ctx.shadowBlur = shadowBlur || 4
          ctx.shadowOffsetX = 2
          ctx.shadowOffsetY = 2
        }
        ctx.fillText(char, x, curY)
        ctx.restore()
        curY += spacing
      }
    }

    return curY
  }

  /**
   * 计算文字渲染尺寸
   */
  measureText(text, fontSize, direction = 'horizontal') {
    if (direction === 'vertical') {
      const spacing = fontSize * 1.15
      return { width: fontSize, height: text.length * spacing }
    }
    return { width: text.length * fontSize, height: fontSize }
  }
}

// 单例
export const bitmapFont = new BitmapFontRenderer()

export default BitmapFontRenderer
