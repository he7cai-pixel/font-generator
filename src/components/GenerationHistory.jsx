import React from 'react'
import { Box, Typography, Card, Chip, IconButton, Stack, Tooltip, Switch, FormControlLabel } from '@mui/material'
import { Download as DownloadIcon, Delete as DeleteIcon, Refresh as ReuseIcon, Favorite as FavoriteIcon, FavoriteBorder as FavoriteBorderIcon, CopyAll as CopyIcon, ContentCopy as CopySmallIcon } from '@mui/icons-material'

// 按日期分组
function groupByDate(history) {
  const groups = {}
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  history.forEach(item => {
    const date = new Date(item.createdAt)
    const dateKey = new Date(date.getFullYear(), date.getMonth(), date.getDate())

    let label
    if (dateKey.getTime() === today.getTime()) {
      label = '今天'
    } else if (dateKey.getTime() === yesterday.getTime()) {
      label = '昨天'
    } else {
      label = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
    }

    if (!groups[label]) groups[label] = []
    groups[label].push(item)
  })

  // 按时间顺序排列：今天 → 昨天 → 更早
  const order = ['今天', '昨天']
  const result = []
  order.forEach(key => {
    if (groups[key]) {
      result.push({ label: key, items: groups[key] })
      delete groups[key]
    }
  })
  // 其余按日期倒序
  Object.keys(groups).sort((a, b) => {
    const [ma, da] = a.split('-').map(Number)
    const [mb, db] = b.split('-').map(Number)
    return (mb * 100 + db) - (ma * 100 + da)
  }).forEach(key => {
    result.push({ label: key, items: groups[key] })
  })

  return result
}

function HistoryCard({ item, onDelete, onDownload, onUse, onToggleFavorite }) {
  const font = item.font || {}
  const isVertical = item.direction === 'vertical'

  const handleCopyCopyright = () => {
    const text = `${item.copyrightOwner} · ${item.font?.name || 'AI'} · AI版权字体 · 自主版权 · 合法商用`
    navigator.clipboard.writeText(text).catch(() => {})
  }

  const handleCopyText = () => {
    navigator.clipboard.writeText(item.text).catch(() => {})
  }

  return (
    <Box>
      {/* 卡片头部信息 */}
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        mb: 0.8, px: 0.3,
      }}>
        <Stack direction="row" spacing={0.8} alignItems="center" sx={{ flex: 1, overflow: 'hidden' }}>
          <Typography variant="body2" sx={{
            fontWeight: 600, fontSize: '0.8rem', color: '#333',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>
            {item.text}
          </Typography>
          <Chip
            label={font.name || '字体'}
            size="small"
            sx={{
              height: 20, fontSize: '0.6rem', fontWeight: 500,
              bgcolor: '#f0f0f0', color: '#666', borderRadius: 1,
              flexShrink: 0,
            }}
          />
          <Chip
            label={isVertical ? '竖向' : '横向'}
            size="small"
            sx={{
              height: 20, fontSize: '0.6rem', fontWeight: 500,
              bgcolor: '#f5f5f5', color: '#999', borderRadius: 1,
              flexShrink: 0,
            }}
          />
        </Stack>

        <Stack direction="row" spacing={0.2} alignItems="center">
          <Tooltip title={item.favorited ? '取消收藏' : '收藏'}>
            <IconButton size="small" onClick={() => onToggleFavorite(item.id)} sx={{ width: 26, height: 26, color: item.favorited ? '#ff4d4f' : '#ccc' }}>
              {item.favorited ? <FavoriteIcon fontSize="small" /> : <FavoriteBorderIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
          <Tooltip title="复制文字">
            <IconButton size="small" onClick={handleCopyText} sx={{ width: 26, height: 26, color: '#999' }}>
              <CopySmallIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="删除">
            <IconButton size="small" onClick={() => onDelete(item.id)} sx={{ width: 26, height: 26, color: '#ccc' }}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Stack>
      </Box>

      {/* 图片区域 */}
      <Card sx={{
        borderRadius: 2, overflow: 'hidden',
        border: '1px solid #f0f0f0',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        '&:hover': { boxShadow: '0 6px 20px rgba(0,0,0,0.08)' },
      }}>
        <Box sx={{
          height: 160, display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative', p: 2, overflow: 'hidden', bgcolor: '#faf6f0',
        }}>
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.text} style={{
              maxHeight: '100%', maxWidth: '100%', objectFit: 'contain', borderRadius: 6,
            }} />
          ) : (
            <Typography sx={{
              color: '#1a1a0a', fontSize: isVertical ? '1.8rem' : '2rem', fontWeight: 700,
              fontFamily: font.fontFamily || 'inherit',
              textShadow: '1px 1px 3px rgba(0,0,0,0.1)',
              writingMode: isVertical ? 'vertical-rl' : 'horizontal-tb',
              letterSpacing: '0.08em',
            }}>
              {item.text}
            </Typography>
          )}
        </Box>

        {/* 底部品牌水印 */}
        <Box sx={{
          py: 0.6, px: 1.5,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderTop: '1px solid #f5f5f5', bgcolor: '#fafafa',
        }}>
          <Typography sx={{
            fontSize: '0.65rem', color: '#bbb', fontWeight: 600, letterSpacing: '0.05em',
          }}>
            贺彩
          </Typography>
          <Chip
            label="AI版权字体"
            size="small"
            sx={{
              height: 16, fontSize: '0.55rem', fontWeight: 600,
              bgcolor: 'transparent', color: '#ccc',
              border: '1px solid #e0e0e0', borderRadius: 0.8,
              '& .MuiChip-label': { px: 0.6 },
            }}
          />
        </Box>
      </Card>
    </Box>
  )
}

function GenerationHistory({ history, onDelete, onDownload, onUse, onToggleFavorite, showFavoritesOnly, onToggleFavoritesFilter }) {
  const filteredHistory = showFavoritesOnly
    ? history.filter(item => item.favorited)
    : history

  const grouped = groupByDate(filteredHistory)

  if (filteredHistory.length === 0) {
    return (
      <Box sx={{
        textAlign: 'center', py: 10, color: 'text.disabled',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5,
      }}>
        <Box sx={{
          width: 88, height: 88, borderRadius: '50%', bgcolor: 'grey.100',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Typography sx={{ fontSize: '2.5rem' }}>🖼</Typography>
        </Box>
        <Typography variant="body1" sx={{ fontWeight: 500, color: 'text.secondary' }}>
          {showFavoritesOnly ? '暂无收藏记录' : '暂无生成记录'}
        </Typography>
        <Typography variant="body2" sx={{ maxWidth: 300 }}>
          {showFavoritesOnly
            ? '在生成历史中点击爱心图标收藏你喜欢的作品'
            : '在左侧配置面板输入文字、选择字体和效果，点击"立即生成"创建你的版权字体作品'}
        </Typography>
      </Box>
    )
  }

  return (
    <Box>
      {/* 只显示收藏开关 */}
      <Box sx={{
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
        mb: 2, px: 0.5,
      }}>
        <FormControlLabel
          control={
            <Switch
              checked={showFavoritesOnly}
              onChange={(e) => onToggleFavoritesFilter(e.target.checked)}
              size="small"
              sx={{
                '& .MuiSwitch-switchBase.Mui-checked': { color: '#7C3AED' },
                '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': { backgroundColor: '#7C3AED' },
              }}
            />
          }
          label={
            <Typography sx={{ fontSize: '0.8rem', color: '#666' }}>
              只显示收藏
            </Typography>
          }
        />
      </Box>

      {/* 按日期分组 */}
      {grouped.map((group) => (
        <Box key={group.label} sx={{ mb: 3 }}>
          {/* 日期标题 */}
          <Typography variant="h6" sx={{
            fontWeight: 700, fontSize: '1.1rem', color: '#1a1a1a',
            mb: 1.5, pl: 0.5,
          }}>
            {group.label}
          </Typography>

          {/* 卡片网格 */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)', xl: 'repeat(4, 1fr)',
            },
            gap: 2.5,
          }}>
            {group.items.map((item) => (
              <HistoryCard
                key={item.id}
                item={item}
                onDelete={onDelete}
                onDownload={onDownload}
                onUse={onUse}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  )
}

export default GenerationHistory
