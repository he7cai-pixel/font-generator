/**
 * 贺彩AI版权字体 — 动态字体加载器
 * 使用 FontFace API 按需加载 public/fonts/ 下的 TTF/OTF/WOFF2/TTC 字体
 * 每个 fontId 对应一个真实字体文件，无需在 index.html 中声明 @font-face
 */

// 字体文件名 → CSS font-family 名称映射
// 统一用 "Font_" 前缀避免与系统字体冲突
const fontFileMap = {
  'hecai_xingkai': { file: 'hecai_xingkai.ttf', family: 'Font_HeCaiXingKai' },
  '851远星夜行手写体': { file: '851远星夜行手写体.ttf', family: 'Font_851YuanXing' },
  'CAISHU': { file: 'CAISHU.ttf', family: 'Font_CAISHU' },
  'DouyinSans-Bold': { file: 'DouyinSans-Bold.woff2', family: 'Font_DouyinSans' },
  'FZFSK': { file: 'FZFSK.ttf', family: 'Font_FZFSK' },
  'HYKaiTiJ': { file: 'HYKaiTiJ.ttf', family: 'Font_HYKaiTiJ' },
  'HYQiHei-55J': { file: 'HYQiHei-55J.ttf', family: 'Font_HYQiHei' },
  'HuaziAI': { file: 'HuaziAI.ttf', family: 'Font_HuaziAI' },
  'NotoSans-Bold': { file: 'NotoSans-Bold.otf', family: 'Font_NotoSansBold' },
  'NotoSans-Regular': { file: 'NotoSans-Regular.otf', family: 'Font_NotoSansRegular' },
  'NotoSerif-Bold': { file: 'NotoSerif-Bold.otf', family: 'Font_NotoSerifBold' },
  'NotoSerif-Regular': { file: 'NotoSerif-Regular.otf', family: 'Font_NotoSerifRegular' },
  'STHeiti': { file: 'STHeiti.ttc', family: 'Font_STHeiti' },
  'YouRanXiaoKai': { file: 'YouRanXiaoKai.ttf', family: 'Font_YouRanXiaoKai' },
  'Z工坊像素圆体16px': { file: 'Z工坊像素圆体16px.ttf', family: 'Font_ZPixel16px' },
  'うつくし明朝体': { file: 'うつくし明朝体.otf', family: 'Font_Utsukushi' },
  '乐米元气团团体': { file: '乐米元气团团体.ttf', family: 'Font_LeMiYuanQi' },
  '乐米小奶泡体': { file: '乐米小奶泡体.ttf', family: 'Font_LeMiNaiPao' },
  '云峰飞云体': { file: '云峰飞云体.ttf', family: 'Font_YunFeiFeiYun' },
  '八丸POP体': { file: '八丸POP体.ttf', family: 'Font_BaMaruPOP' },
  '典迹悦动': { file: '典迹悦动.ttf', family: 'Font_DianJiYueDong' },
  '写意体': { file: '写意体.ttf', family: 'Font_XieYiTi' },
  '刘欢卡通手书': { file: '刘欢卡通手书.ttf', family: 'Font_LiuHuanKaTong' },
  '包参谋慧庭手写体': { file: '包参谋慧庭手写体.ttf', family: 'Font_BaoCanMou' },
  '千图笔锋手写体': { file: '千图笔锋手写体.ttf', family: 'Font_QianTuBiFeng' },
  '千图纤墨体': { file: '千图纤墨体.ttf', family: 'Font_QianTuXianMo' },
  '卓特悦动黑': { file: '卓特悦动黑.ttf', family: 'Font_ZhuoTeYueDong' },
  '卓特清雅体': { file: '卓特清雅体.ttf', family: 'Font_ZhuoTeQingYa' },
  '卓特自由体': { file: '卓特自由体.ttf', family: 'Font_ZhuoTeZiYou' },
  '圆构黑体': { file: '圆构黑体.ttf', family: 'Font_YuanGouHei' },
  '小城拉风体': { file: '小城拉风体.ttf', family: 'Font_XiaoChengLaFeng' },
  '拙黑拼贴体': { file: '拙黑拼贴体.ttf', family: 'Font_ZhuoHeiPinTie' },
  '新愚公装甲宋A简': { file: '新愚公装甲宋A简.ttf', family: 'Font_XinYuGong' },
  '朝华打字机': { file: '朝华打字机.ttf', family: 'Font_ZhaoHuaDaZiJi' },
  '朝华标题': { file: '朝华标题.ttf', family: 'Font_ZhaoHuaBiaoTi' },
  '标小智无界黑': { file: '标小智无界黑.ttf', family: 'Font_BiaoXiaoZhi' },
  '正格点黑16': { file: '正格点黑16.ttf', family: 'Font_ZhengGeDianHei' },
  '江西拙楷': { file: '江西拙楷.ttf', family: 'Font_JiangXiZhuoKai' },
  '油茶馓子体': { file: '油茶馓子体.ttf', family: 'Font_YouChaSanZi' },
  '法华文楷': { file: '法华文楷.ttf', family: 'Font_FaHuaWenKai' },
  '润植家康熙字典美化体': { file: '润植家康熙字典美化体.ttf', family: 'Font_RunZhiJia' },
  '温州鹿城瓯韵体': { file: '温州鹿城瓯韵体.ttf', family: 'Font_WenZhouOuYun' },
  '游趣体繁': { file: '游趣体繁.ttf', family: 'Font_YouQuTiFan' },
  '演示悠然小楷': { file: '演示悠然小楷.ttf', family: 'Font_YanShiYouRanKai' },
  '演示悠然小楷2.0': { file: '演示悠然小楷2.0.ttf', family: 'Font_YanShiYouRanKai2' },
  '演示斜黑体': { file: '演示斜黑体.otf', family: 'Font_YanShiXieHei' },
  '演示秋鸿楷': { file: '演示秋鸿楷.ttf', family: 'Font_YanShiQiuHongKai' },
  '玄宗体': { file: '玄宗体.otf', family: 'Font_XuanZongTi' },
  '瑞美加张清平硬笔行书': { file: '瑞美加张清平硬笔行书.ttf', family: 'Font_RuiMeiZhang' },
  '荆南波波黑Black': { file: '荆南波波黑Black.ttf', family: 'Font_JingNanBoBo' },
  '荷塘月色手写体': { file: '荷塘月色手写体.ttf', family: 'Font_HeTangYueSe' },
  '衡山毛笔体': { file: '衡山毛笔体.ttf', family: 'Font_HengShanMaoBi' },
  '衡山毛笔草书': { file: '衡山毛笔草书.ttf', family: 'Font_HengShanCaoShu' },
  '衡山毛笔行书': { file: '衡山毛笔行书.ttf', family: 'Font_HengShanXingShu' },
  '迫真打字油印体': { file: '迫真打字油印体.ttf', family: 'Font_PoZhenDaZi' },
  '钟齐志莽行书': { file: '钟齐志莽行书.ttf', family: 'Font_ZhongQiZhiMang' },
  '问藏书房Regular': { file: '问藏书房Regular.ttf', family: 'Font_WenCangShuFang' },
  '阿里妈妈东方大楷': { file: '阿里妈妈东方大楷.ttf', family: 'Font_AliMaMaDaKai' },
  '阿里妈妈刀隶体': { file: '阿里妈妈刀隶体.ttf', family: 'Font_AliMaMaDaoLi' },
  '阿里妈妈数黑Bold': { file: '阿里妈妈数黑Bold.ttf', family: 'Font_AliMaMaShuHei' },
  '阿里妈妈方圆体RoundRegular': { file: '阿里妈妈方圆体RoundRegular.ttf', family: 'Font_AliMaMaFangYuan' },
  '霞鹜新晰黑': { file: '霞鹜新晰黑.ttf', family: 'Font_XiaHuXinXiHei' },
  '霞鹜新致宋': { file: '霞鹜新致宋一款简约典雅的中文宋体字型基于IPAmj明朝.ttf', family: 'Font_XiaHuXinZhiSong' },
  '霞鹜晰黑重制版': { file: '霞鹜晰黑重制版回归旧字形写法_原有霞鹜晰黑推倒重来.ttf', family: 'Font_XiaHuXiHei' },
  '霞鹜致宋': { file: '霞鹜致宋.ttf', family: 'Font_XiaHuZhiSong' },
  '韩契在民体6.0': { file: '韩契在民体6.0外柔内刚_继承了历史上的宫体.ttf', family: 'Font_HanQiZaiMin' },
  '香港民间字集': { file: '香港民间字集.otf', family: 'Font_XiangGangMinJian' },
  '龚帆免费体': { file: '龚帆免费体.ttf', family: 'Font_GongFan' },
}

// 已加载字体缓存
const loadedFonts = new Map()
// 正在加载的字体 Promise
const loadingFonts = new Map()

/**
 * 动态加载单个字体
 * @param {string} fontKey - fontFileMap 中的 key
 * @returns {Promise<string>} 加载成功返回 fontFamily 名称
 */
export async function loadFont(fontKey) {
  if (loadedFonts.has(fontKey)) return fontFileMap[fontKey].family
  if (loadingFonts.has(fontKey)) return loadingFonts.get(fontKey)

  const fontInfo = fontFileMap[fontKey]
  if (!fontInfo) {
    console.warn(`[FontLoader] 字体未找到: ${fontKey}`)
    return null
  }

  const loadPromise = (async () => {
    try {
      const ext = fontInfo.file.split('.').pop()
      const mimeType = ext === 'woff2' ? 'font/woff2'
        : ext === 'otf' ? 'font/otf'
        : ext === 'ttc' ? 'font/collection'
        : 'font/ttf'

      const fontFace = new FontFace(
        fontInfo.family,
        `url(/fonts/${encodeURIComponent(fontInfo.file)}) format('${ext === 'woff2' ? 'woff2' : ext === 'otf' ? 'opentype' : ext === 'ttc' ? 'collection' : 'truetype'})`,
        { style: 'normal', weight: 'normal' }
      )

      const loaded = await fontFace.load()
      document.fonts.add(loaded)
      loadedFonts.set(fontKey, fontInfo.family)
      console.log(`[FontLoader] 加载成功: ${fontKey} → ${fontInfo.family}`)
      return fontInfo.family
    } catch (e) {
      console.error(`[FontLoader] 加载失败: ${fontKey}`, e)
      loadedFonts.set(fontKey, null)
      return null
    }
  })()

  loadingFonts.set(fontKey, loadPromise)
  return loadPromise
}

/**
 * 确保 Canvas 渲染前字体已加载
 * @param {string} fontFamily - CSS font-family 值
 */
export async function ensureFontLoaded(fontFamily) {
  const family = fontFamily.replace(/['"]/g, '').split(',')[0].trim()
  try {
    await document.fonts.load(`normal 48px "${family}"`)
  } catch (e) {
    console.warn('[FontLoader] 字体检查超时，使用后备字体', family)
  }
}

/**
 * 获取字体的 CSS font-family 字符串（含后备）
 * @param {string} fontKey
 * @param {string} fallback
 */
export function getFontFamilyCSS(fontKey, fallback = 'sans-serif') {
  const info = fontFileMap[fontKey]
  if (!info) return fallback
  return `"${info.family}", ${fallback}`
}

/**
 * 获取所有字体信息（供字体列表使用）
 */
export function getAllFontInfo() {
  return Object.entries(fontFileMap).map(([key, info]) => ({
    key,
    fontFamily: `"${info.family}"`,
    fileName: info.file,
  }))
}

export { fontFileMap }
export default { loadFont, ensureFontLoaded, getFontFamilyCSS, getAllFontInfo, fontFileMap }
