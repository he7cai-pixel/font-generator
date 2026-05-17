/**
 * 字体列表 & 生成数据
 * 每个字体都对应 public/fonts/ 下的真实字体文件
 * 使用 fontLoader.js 动态加载，无需 index.html @font-face
 */

export const fontList = [
  // ★★★ 贺彩AI版权字体 — zi2zi风格迁移生成 ★★★
  {
    id: 'font-hecai-xingkai',
    name: '贺彩行楷',
    fontKey: 'hecai_xingkai',
    style: 'calligraphy',
    fontFamily: '"Font_HeCaiXingKai", cursive',
    description: '贺彩行楷 · AI生成 · 自主版权',
    bgGradient: 'linear-gradient(135deg, #5D4037 0%, #8D6E63 50%, #D7CCC8 100%)',
    isAIGenerated: true,
    isHeCaiOwn: true,
    isNew: true,
  },
  // 书法体风格
  {
    id: 'font-hysmb', name: '衡山毛笔体', fontKey: '衡山毛笔体',
    style: 'calligraphy', fontFamily: '"Font_HengShanMaoBi", cursive',
    description: '毛笔书法 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E2723 0%, #5D4037 50%, #8D6E63 100%)', isNew: false,
  },
  {
    id: 'font-hsxs', name: '衡山毛笔行书', fontKey: '衡山毛笔行书',
    style: 'calligraphy', fontFamily: '"Font_HengShanXingShu", cursive',
    description: '行书风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #4E342E 0%, #6D4C41 100%)', isNew: false,
  },
  {
    id: 'font-hscs', name: '衡山毛笔草书', fontKey: '衡山毛笔草书',
    style: 'calligraphy', fontFamily: '"Font_HengShanCaoShu", cursive',
    description: '草书风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E2723 0%, #795548 100%)', isNew: false,
  },
  {
    id: 'font-bcmht', name: '包参谋慧庭手写体', fontKey: '包参谋慧庭手写体',
    style: 'calligraphy', fontFamily: '"Font_BaoCanMou", cursive',
    description: '手写书法 · 免费商用', bgGradient: 'linear-gradient(135deg, #5D4037 0%, #BCAAA4 100%)', isNew: false,
  },
  {
    id: 'font-htys', name: '荷塘月色手写体', fontKey: '荷塘月色手写体',
    style: 'calligraphy', fontFamily: '"Font_HeTangYueSe", cursive',
    description: '秀丽手写 · 免费商用', bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)', isNew: false,
  },
  {
    id: 'font-ysyrk', name: '演示悠然小楷', fontKey: '演示悠然小楷',
    style: 'calligraphy', fontFamily: '"Font_YanShiYouRanKai", cursive',
    description: '小楷风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-ysyrk2', name: '演示悠然小楷2.0', fontKey: '演示悠然小楷2.0',
    style: 'calligraphy', fontFamily: '"Font_YanShiYouRanKai2", cursive',
    description: '小楷升级 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #4A6741 100%)', isNew: false,
  },
  {
    id: 'font-ysqhk', name: '演示秋鸿楷', fontKey: '演示秋鸿楷',
    style: 'calligraphy', fontFamily: '"Font_YanShiQiuHongKai", cursive',
    description: '秋鸿楷书 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E5151 0%, #DECBA4 100%)', isNew: false,
  },
  {
    id: 'font-jxzk', name: '江西拙楷', fontKey: '江西拙楷',
    style: 'calligraphy', fontFamily: '"Font_JiangXiZhuoKai", cursive',
    description: '拙楷风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #4A6741 50%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-fhwk', name: '法华文楷', fontKey: '法华文楷',
    style: 'calligraphy', fontFamily: '"Font_FaHuaWenKai", cursive',
    description: '文楷风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-zqzm', name: '钟齐志莽行书', fontKey: '钟齐志莽行书',
    style: 'calligraphy', fontFamily: '"Font_ZhongQiZhiMang", cursive',
    description: '志莽行书 · 免费商用', bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', isNew: false,
  },
  {
    id: 'font-xzt', name: '玄宗体', fontKey: '玄宗体',
    style: 'calligraphy', fontFamily: '"Font_XuanZongTi", cursive',
    description: '玄宗风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E5151 0%, #DECBA4 100%)', isNew: false,
  },
  {
    id: 'font-xyt', name: '写意体', fontKey: '写意体',
    style: 'calligraphy', fontFamily: '"Font_XieYiTi", cursive',
    description: '写意风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', isNew: false,
  },
  {
    id: 'font-wcsf', name: '问藏书房Regular', fontKey: '问藏书房Regular',
    style: 'calligraphy', fontFamily: '"Font_WenCangShuFang", cursive',
    description: '书房风 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #4A6741 100%)', isNew: false,
  },
  {
    id: 'font-almm', name: '阿里妈妈东方大楷', fontKey: '阿里妈妈东方大楷',
    style: 'calligraphy', fontFamily: '"Font_AliMaMaDaKai", cursive',
    description: '东方大楷 · 免费商用', bgGradient: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)', isNew: false,
  },
  {
    id: 'font-almmdl', name: '阿里妈妈刀隶体', fontKey: '阿里妈妈刀隶体',
    style: 'calligraphy', fontFamily: '"Font_AliMaMaDaoLi", cursive',
    description: '刀隶风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #5D4037 0%, #BCAAA4 100%)', isNew: false,
  },
  {
    id: 'font-rmjzq', name: '瑞美加张清平硬笔行书', fontKey: '瑞美加张清平硬笔行书',
    style: 'calligraphy', fontFamily: '"Font_RuiMeiZhang", cursive',
    description: '硬笔行书 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E5151 0%, #DECBA4 100%)', isNew: false,
  },
  {
    id: 'font-qtbfs', name: '千图笔锋手写体', fontKey: '千图笔锋手写体',
    style: 'calligraphy', fontFamily: '"Font_QianTuBiFeng", cursive',
    description: '笔锋手写 · 免费商用', bgGradient: 'linear-gradient(135deg, #3E5151 0%, #DECBA4 100%)', isNew: false,
  },
  {
    id: 'font-851yx', name: '851远星夜行手写体', fontKey: '851远星夜行手写体',
    style: 'calligraphy', fontFamily: '"Font_851YuanXing", cursive',
    description: '夜行手写 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-yrkxk', name: 'YouRanXiaoKai', fontKey: 'YouRanXiaoKai',
    style: 'calligraphy', fontFamily: '"Font_YouRanXiaoKai", cursive',
    description: '悠然小楷 · 免费商用', bgGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', isNew: false,
  },
  // 现代体风格
  {
    id: 'font-almmsh', name: '阿里妈妈数黑Bold', fontKey: '阿里妈妈数黑Bold',
    style: 'modern', fontFamily: '"Font_AliMaMaShuHei", sans-serif',
    description: '数黑粗体 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-almmfy', name: '阿里妈妈方圆体', fontKey: '阿里妈妈方圆体RoundRegular',
    style: 'modern', fontFamily: '"Font_AliMaMaFangYuan", sans-serif',
    description: '方圆体 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-xhxxh', name: '霞鹜新晰黑', fontKey: '霞鹜新晰黑',
    style: 'modern', fontFamily: '"Font_XiaHuXinXiHei", sans-serif',
    description: '新晰黑 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-xhxhz', name: '霞鹜晰黑(重制版)', fontKey: '霞鹜晰黑重制版',
    style: 'modern', fontFamily: '"Font_XiaHuXiHei", sans-serif',
    description: '晰黑重制 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-xhxzs', name: '霞鹜新致宋', fontKey: '霞鹜新致宋',
    style: 'modern', fontFamily: '"Font_XiaHuXinZhiSong", serif',
    description: '新致宋体 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-xhzs', name: '霞鹜致宋', fontKey: '霞鹜致宋',
    style: 'modern', fontFamily: '"Font_XiaHuZhiSong", serif',
    description: '致宋风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', isNew: false,
  },
  {
    id: 'font-hyqh', name: 'HYQiHei-55J', fontKey: 'HYQiHei-55J',
    style: 'modern', fontFamily: '"Font_HYQiHei", sans-serif',
    description: ' HYQiHei · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-hykt', name: 'HYKaiTiJ', fontKey: 'HYKaiTiJ',
    style: 'modern', fontFamily: '"Font_HYKaiTiJ", serif',
    description: 'HY楷体 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-ztywqh', name: '卓特悦动黑', fontKey: '卓特悦动黑',
    style: 'modern', fontFamily: '"Font_ZhuoTeYueDong", sans-serif',
    description: '悦动黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)', isNew: false,
  },
  {
    id: 'font-ztqyt', name: '卓特清雅体', fontKey: '卓特清雅体',
    style: 'modern', fontFamily: '"Font_ZhuoTeQingYa", sans-serif',
    description: '清雅风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-bxzwjh', name: '标小智无界黑', fontKey: '标小智无界黑',
    style: 'modern', fontFamily: '"Font_BiaoXiaoZhi", sans-serif',
    description: '无界黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-yghh', name: '圆构黑体', fontKey: '圆构黑体',
    style: 'modern', fontFamily: '"Font_YuanGouHei", sans-serif',
    description: '圆构黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-zhbpt', name: '拙黑拼贴体', fontKey: '拙黑拼贴体',
    style: 'modern', fontFamily: '"Font_ZhuoHeiPinTie", sans-serif',
    description: '拼贴黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-zgdh16', name: '正格点黑16', fontKey: '正格点黑16',
    style: 'modern', fontFamily: '"Font_ZhengGeDianHei", sans-serif',
    description: '点阵黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #5D4037 0%, #BCAAA4 100%)', isNew: false,
  },
  {
    id: 'font-xydaiji', name: '朝华打字机', fontKey: '朝华打字机',
    style: 'modern', fontFamily: '"Font_ZhaoHuaDaZiJi", monospace',
    description: '打字机风 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-xybt', name: '朝华标题', fontKey: '朝华标题',
    style: 'modern', fontFamily: '"Font_ZhaoHuaBiaoTi", sans-serif',
    description: '标题黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)', isNew: false,
  },
  {
    id: 'font-pzdyyt', name: '迫真打字油印体', fontKey: '迫真打字油印体',
    style: 'modern', fontFamily: '"Font_PoZhenDaZi", monospace',
    description: '油印风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-xyxh', name: '演示斜黑体', fontKey: '演示斜黑体',
    style: 'modern', fontFamily: '"Font_YanShiXieHei", sans-serif',
    description: '斜黑风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-xyzgsona', name: '新愚公装甲宋A简', fontKey: '新愚公装甲宋A简',
    style: 'modern', fontFamily: '"Font_XinYuGong", serif',
    description: '装甲宋体 · 免费商用', bgGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', isNew: false,
  },
  {
    id: 'font-yqtf', name: '游趣体繁', fontKey: '游趣体繁',
    style: 'modern', fontFamily: '"Font_YouQuTiFan", sans-serif',
    description: '游趣风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-jnbbh', name: '荆南波波黑Black', fontKey: '荆南波波黑Black',
    style: 'modern', fontFamily: '"Font_JingNanBoBo", sans-serif',
    description: '波波黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-xgmjz', name: '香港民间字集', fontKey: '香港民间字集',
    style: 'modern', fontFamily: '"Font_XiangGangMinJian", sans-serif',
    description: '香港民间 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-rzjkxd', name: '润植家康熙字典美化体', fontKey: '润植家康熙字典美化体',
    style: 'modern', fontFamily: '"Font_RunZhiJia", serif',
    description: '康熙字典 · 免费商用', bgGradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)', isNew: false,
  },
  {
    id: 'font-hcqm6', name: '韩契在民体6.0', fontKey: '韩契在民体6.0',
    style: 'modern', fontFamily: '"Font_HanQiZaiMin", sans-serif',
    description: '在民风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-dybb', name: 'DouyinSans-Bold', fontKey: 'DouyinSans-Bold',
    style: 'modern', fontFamily: '"Font_DouyinSans", sans-serif',
    description: '抖音Sans · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-zgf', name: 'FZFSK', fontKey: 'FZFSK',
    style: 'modern', fontFamily: '"Font_FZFSK", sans-serif',
    description: 'FZFSK · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-nsb', name: 'NotoSans-Bold', fontKey: 'NotoSans-Bold',
    style: 'modern', fontFamily: '"Font_NotoSansBold", sans-serif',
    description: '思源黑体粗 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  {
    id: 'font-nsr', name: 'NotoSans-Regular', fontKey: 'NotoSans-Regular',
    style: 'modern', fontFamily: '"Font_NotoSansRegular", sans-serif',
    description: '思源黑体 · 免费商用', bgGradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)', isNew: false,
  },
  {
    id: 'font-nsb2', name: 'NotoSerif-Bold', fontKey: 'NotoSerif-Bold',
    style: 'modern', fontFamily: '"Font_NotoSerifBold", serif',
    description: '思源宋体粗 · 免费商用', bgGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', isNew: false,
  },
  {
    id: 'font-nsr2', name: 'NotoSerif-Regular', fontKey: 'NotoSerif-Regular',
    style: 'modern', fontFamily: '"Font_NotoSerifRegular", serif',
    description: '思源宋体 · 免费商用', bgGradient: 'linear-gradient(135deg, #232526 0%, #414345 100%)', isNew: false,
  },
  {
    id: 'font-hzai', name: 'HuaziAI', fontKey: 'HuaziAI',
    style: 'modern', fontFamily: '"Font_HuaziAI", sans-serif',
    description: '华字AI · 免费商用', bgGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', isNew: false,
  },
  {
    id: 'font-cs', name: 'CAISHU', fontKey: 'CAISHU',
    style: 'modern', fontFamily: '"Font_CAISHU", sans-serif',
    description: 'CAISHU · 免费商用', bgGradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)', isNew: false,
  },
  {
    id: 'font-zgpxyt', name: 'Z工坊像素圆体16px', fontKey: 'Z工坊像素圆体16px',
    style: 'modern', fontFamily: '"Font_ZPixel16px", sans-serif',
    description: '像素圆体 · 免费商用', bgGradient: 'linear-gradient(135deg, #0c3483 0%, #a2b6df 100%)', isNew: false,
  },
  {
    id: 'font-utsukushi', name: 'うつくし明朝体', fontKey: 'うつくし明朝体',
    style: 'modern', fontFamily: '"Font_Utsukushi", serif',
    description: '日本明朝 · 免费商用', bgGradient: 'linear-gradient(135deg, #3C3B3F 0%, #605C3C 100%)', isNew: false,
  },
  // 艺术体风格
  {
    id: 'font-ztzyt', name: '卓特自由体', fontKey: '卓特自由体',
    style: 'artistic', fontFamily: '"Font_ZhuoTeZiYou", cursive',
    description: '自由风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)', isNew: false,
  },
  {
    id: 'font-wzloyt', name: '温州鹿城瓯韵体', fontKey: '温州鹿城瓯韵体',
    style: 'artistic', fontFamily: '"Font_WenZhouOuYun", cursive',
    description: '瓯韵风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 50%, #fee140 100%)', isNew: false,
  },
  {
    id: 'font-ycszt', name: '油茶馓子体', fontKey: '油茶馓子体',
    style: 'artistic', fontFamily: '"Font_YouChaSanZi", cursive',
    description: '油茶风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)', isNew: false,
  },
  {
    id: 'font-djyd', name: '典迹悦动', fontKey: '典迹悦动',
    style: 'artistic', fontFamily: '"Font_DianJiYueDong", cursive',
    description: '悦动风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)', isNew: false,
  },
  {
    id: 'font-lhkt', name: '刘欢卡通手书', fontKey: '刘欢卡通手书',
    style: 'artistic', fontFamily: '"Font_LiuHuanKaTong", cursive',
    description: '卡通手书 · 免费商用', bgGradient: 'linear-gradient(135deg, #2C3E50 0%, #6B8E23 100%)', isNew: false,
  },
  {
    id: 'font-gfmt', name: '龚帆免费体', fontKey: '龚帆免费体',
    style: 'artistic', fontFamily: '"Font_GongFan", cursive',
    description: '龚帆风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FFC3A0 0%, #FFAFBD 100%)', isNew: false,
  },
  {
    id: 'font-yffy', name: '云峰飞云体', fontKey: '云峰飞云体',
    style: 'artistic', fontFamily: '"Font_YunFeiFeiYun", cursive',
    description: '飞云风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #C9D6FF 0%, #E2E2E2 100%)', isNew: false,
  },
  {
    id: 'font-qtxmt', name: '千图纤墨体', fontKey: '千图纤墨体',
    style: 'artistic', fontFamily: '"Font_QianTuXianMo", cursive',
    description: '纤墨风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF6B6B 0%, #FFE66D 100%)', isNew: false,
  },
  {
    id: 'font-lmyq', name: '乐米元气团团体', fontKey: '乐米元气团团体',
    style: 'artistic', fontFamily: '"Font_LeMiYuanQi", cursive',
    description: '元气风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FFC3A0 0%, #FFAFBD 100%)', isNew: false,
  },
  {
    id: 'font-lmxnp', name: '乐米小奶泡体', fontKey: '乐米小奶泡体',
    style: 'artistic', fontFamily: '"Font_LeMiNaiPao", cursive',
    description: '奶泡风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)', isNew: false,
  },
  {
    id: 'font-bmpop', name: '八丸POP体', fontKey: '八丸POP体',
    style: 'artistic', fontFamily: '"Font_BaMaruPOP", cursive',
    description: 'POP风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FFC3A0 0%, #FFAFBD 100%)', isNew: false,
  },
  {
    id: 'font-xclf', name: '小城拉风体', fontKey: '小城拉风体',
    style: 'artistic', fontFamily: '"Font_XiaoChengLaFeng", cursive',
    description: '拉风风格 · 免费商用', bgGradient: 'linear-gradient(135deg, #FF9A9E 0%, #FECFEF 100%)', isNew: false,
  },
]

/* 参考灵感数据 */
export const inspirationList = [
  { id: 'insp-1', text: '价值共生 行稳致远', style: 'calligraphy', subStyle: '秀丽', direction: 'horizontal', fontIndex: 0, bgColor: '#faf6f0', textColor: '#1a1a0a' },
  { id: 'insp-2', text: '手撕面包', style: 'calligraphy', subStyle: '粗毫', direction: 'vertical', fontIndex: 5, bgColor: '#faf6f0', textColor: '#1a1a0a' },
  { id: 'insp-3', text: '手打柠檬茶', style: 'calligraphy', subStyle: '秀丽', direction: 'horizontal', fontIndex: 2, bgColor: '#faf6f0', textColor: '#1a1a0a' },
  { id: 'insp-4', text: '安德玛', style: 'modern', subStyle: '黑体', direction: 'horizontal', fontIndex: 21, bgColor: '#1a1a2e', textColor: '#ffffff' },
  { id: 'insp-5', text: '桃酥', style: 'artistic', subStyle: '创意', direction: 'horizontal', fontIndex: 46, bgColor: '#16213e', textColor: '#f093fb' },
  { id: 'insp-6', text: '限时直降', style: 'modern', subStyle: '黑体', direction: 'horizontal', fontIndex: 29, bgColor: '#1a1a2e', textColor: '#ffffff' },
  { id: 'insp-7', text: '春日花开', style: 'calligraphy', subStyle: '小楷', direction: 'vertical', fontIndex: 6, bgColor: '#faf6f0', textColor: '#1a1a0a' },
  { id: 'insp-8', text: '双十一狂欢节', style: 'artistic', subStyle: 'POP', direction: 'horizontal', fontIndex: 56, bgColor: '#16213e', textColor: '#fee140' },
  { id: 'insp-9', text: '墨香书韵', style: 'calligraphy', subStyle: '行书', direction: 'vertical', fontIndex: 2, bgColor: '#faf6f0', textColor: '#1a1a0a' },
  { id: 'insp-10', text: '科技创新', style: 'modern', subStyle: '黑体', direction: 'horizontal', fontIndex: 29, bgColor: '#1a1a2e', textColor: '#ffffff' },
  { id: 'insp-11', text: '甜蜜时光', style: 'artistic', subStyle: '手写', direction: 'vertical', fontIndex: 55, bgColor: '#fff5f5', textColor: '#ff6b6b' },
  { id: 'insp-12', text: '龙腾虎跃', style: 'calligraphy', subStyle: '大楷', direction: 'horizontal', fontIndex: 36, bgColor: '#faf6f0', textColor: '#1a1a0a' },
]

/* 生成历史 */
export const mockHistory = []
