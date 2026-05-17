import React, { useState, useMemo, useEffect, useRef } from 'react'
import {
  Box, Typography, TextField, Button, Grid, Card, CardContent, Stack, Tooltip
} from '@mui/material'
import { AutoFixHigh as GenerateIcon, Check as CheckIcon } from '@mui/icons-material'
import { fontList } from '../mock/fonts'
import { loadFont } from '../utils/fontLoader'

const effectTabs = [
  { value: 'calligraphy', label: '书法体' },
  { value: 'modern', label: '现代体' },
  { value: 'artistic', label: '艺术体' },
]

// 方向图标组件
function DirectionIcon({ direction, size = 20 }) {
  if (direction === 'horizontal') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="6" width="18" height="12" rx="1.5" />
        <line x1="7" y1="10" x2="17" y2="10" />
        <line x1="7" y1="14" x2="13" y2="14" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="3" width="12" height="18" rx="1.5" />
      <line x1="10" y1="7" x2="10" y2="17" />
      <line x1="14" y1="7" x2="14" y2="13" />
    </svg>
  )
}

function FontPreviewCard({ font, isSelected, direction, previewText, onClick }) {
  const loadedRef = useRef(false)

  useEffect(() => {
    if (!font.fontKey || loadedRef.current) return
    loadedRef.current = true
    loadFont(font.fontKey)
  }, [font.fontKey])

  const displayText = previewText?.trim() || '字体预览'

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        borderRadius: 2,
        border: '1.5px solid',
        borderColor: isSelected ? '#7C3AED' : '#e8e8e8',
        boxShadow: isSelected
          ? '0 0 0 2px rgba(124,58,237,0.15), 0 2px 8px rgba(0,0,0,0.06)'
          : 'none',
        transition: 'all 0.2s cubic-bezier(0.4,0,0.2,1)',
        position: 'relative',
        overflow: 'visible',
        bgcolor: 'white',
        '&:hover': {
          borderColor: isSelected ? '#7C3AED' : '#c4c4c4',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        },
      }}
    >
      {/* NEW 角标 */}
      {font.isNew && (
        <Box sx={{
          position: 'absolute', top: -1, left: -1, zIndex: 2,
          width: 0, height: 0,
          borderStyle: 'solid',
          borderWidth: '22px 22px 0 0',
          borderColor: '#ff4d4f transparent transparent transparent',
          borderRadius: '2px 0 0 0',
        }}>
          <Typography sx={{
            position: 'absolute', top: -19, left: 2,
            fontSize: '0.55rem', fontWeight: 700, color: 'white',
            transform: 'rotate(-45deg)', whiteSpace: 'nowrap',
          }}>
            NEW
          </Typography>
        </Box>
      )}

      {/* AI 角标 */}
      {font.isAIGenerated && (
        <Box sx={{
          position: 'absolute', top: -6, right: -6, zIndex: 2,
          background: 'linear-gradient(135deg, #7C3AED, #A855F7)',
          color: 'white', fontSize: '0.55rem', fontWeight: 700,
          px: 0.8, py: 0.2, borderRadius: 1,
          boxShadow: '0 2px 6px rgba(124,58,237,0.3)',
        }}>
          AI
        </Box>
      )}

      <CardContent sx={{ p: 1, '&:last-child': { pb: 1 } }}>
        {/* 字体预览区域 */}
        <Box sx={{
          height: 68, borderRadius: 1.5,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: font.bgGradient || '#f5f5f5',
          mb: 0.8, overflow: 'hidden', position: 'relative',
        }}>
          <Typography sx={{
            color: 'white', fontSize: direction === 'vertical' ? '1.2rem' : '1.3rem', fontWeight: 700,
            fontFamily: font.fontFamily || 'inherit',
            textShadow: '1px 1px 4px rgba(0,0,0,0.4)',
            writingMode: direction === 'vertical' ? 'vertical-rl' : 'horizontal-tb',
            letterSpacing: '0.06em', lineHeight: 1.3, userSelect: 'none',
            textAlign: 'center',
          }}>
            {displayText.length > 5 ? displayText.slice(0, 5) : displayText}
          </Typography>
        </Box>

        {/* 字体名称 */}
        <Tooltip title={font.name} placement="bottom">
          <Typography variant="caption" sx={{
            fontWeight: isSelected ? 700 : 500,
            display: 'block', textAlign: 'center',
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            color: isSelected ? '#7C3AED' : '#333',
            fontSize: '0.72rem',
          }}>
            {font.name}
          </Typography>
        </Tooltip>
      </CardContent>
    </Card>
  )
}

function FontConfig({ config, onConfigChange, onGenerate, loading }) {
  const { text, direction, effects, selectedFont } = config
  const [activeEffectTab, setActiveEffectTab] = useState(
    effects?.[0] === '书法体' ? 'calligraphy' : effects?.[0] === '艺术体' ? 'artistic' : 'modern'
  )

  // 根据当前效果Tab过滤字体
  const filteredFonts = useMemo(() => {
    return fontList.filter(font => font.style === activeEffectTab)
  }, [activeEffectTab])

  // 切换效果Tab时同步更新effects
  const handleEffectTabChange = (tabValue) => {
    setActiveEffectTab(tabValue)
    const effectName = tabValue === 'calligraphy' ? '书法体' : tabValue === 'modern' ? '现代体' : '艺术体'
    onConfigChange({ ...config, effects: [effectName] })
  }

  // 当前预览文字
  const previewText = text?.trim() || ''

  return (
    <Box sx={{ p: 2, height: '100%', overflow: 'auto', '&::-webkit-scrollbar': { width: 4 } }}>
      {/* 文字内容 */}
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="body2" sx={{
          mb: 1, fontWeight: 600, color: '#333', fontSize: '0.85rem',
        }}>
          文字内容
        </Typography>
        <TextField
          fullWidth
          placeholder="输入文字内容"
          value={text}
          onChange={(e) => onConfigChange({ ...config, text: e.target.value })}
          variant="outlined" size="small"
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 2, fontSize: '0.9rem', bgcolor: 'white',
              '& fieldset': { borderColor: '#e0e0e0' },
              '&:hover fieldset': { borderColor: '#bdbdbd' },
              '&.Mui-focused fieldset': { borderColor: '#7C3AED', borderWidth: 1.5 },
            },
          }}
        />
      </Box>

      {/* 文字方向 */}
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="body2" sx={{
          mb: 1, fontWeight: 600, color: '#333', fontSize: '0.85rem',
        }}>
          文字方向
        </Typography>
        <Stack direction="row" spacing={1.5}>
          {/* 横向 */}
          <Box
            onClick={() => onConfigChange({ ...config, direction: 'horizontal' })}
            sx={{
              flex: 1, display: 'flex', alignItems: 'center', gap: 1,
              px: 1.5, py: 1, borderRadius: 2, cursor: 'pointer',
              border: '1.5px solid',
              borderColor: direction === 'horizontal' ? '#7C3AED' : '#e0e0e0',
              bgcolor: direction === 'horizontal' ? '#f3e8ff' : 'white',
              transition: 'all 0.2s',
              '&:hover': { borderColor: direction === 'horizontal' ? '#7C3AED' : '#bdbdbd' },
            }}
          >
            <Box sx={{
              width: 18, height: 18, borderRadius: '4px',
              border: '2px solid',
              borderColor: direction === 'horizontal' ? '#7C3AED' : '#bdbdbd',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {direction === 'horizontal' && (
                <CheckIcon sx={{ fontSize: 14, color: '#7C3AED' }} />
              )}
            </Box>
            <DirectionIcon direction="horizontal" size={18} />
            <Typography sx={{
              fontSize: '0.8rem', fontWeight: direction === 'horizontal' ? 600 : 400,
              color: direction === 'horizontal' ? '#7C3AED' : '#666',
            }}>
              横向
            </Typography>
          </Box>

          {/* 竖向 */}
          <Box
            onClick={() => onConfigChange({ ...config, direction: 'vertical' })}
            sx={{
              flex: 1, display: 'flex', alignItems: 'center', gap: 1,
              px: 1.5, py: 1, borderRadius: 2, cursor: 'pointer',
              border: '1.5px solid',
              borderColor: direction === 'vertical' ? '#7C3AED' : '#e0e0e0',
              bgcolor: direction === 'vertical' ? '#f3e8ff' : 'white',
              transition: 'all 0.2s',
              '&:hover': { borderColor: direction === 'vertical' ? '#7C3AED' : '#bdbdbd' },
            }}
          >
            <Box sx={{
              width: 18, height: 18, borderRadius: '4px',
              border: '2px solid',
              borderColor: direction === 'vertical' ? '#7C3AED' : '#bdbdbd',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              {direction === 'vertical' && (
                <CheckIcon sx={{ fontSize: 14, color: '#7C3AED' }} />
              )}
            </Box>
            <DirectionIcon direction="vertical" size={18} />
            <Typography sx={{
              fontSize: '0.8rem', fontWeight: direction === 'vertical' ? 600 : 400,
              color: direction === 'vertical' ? '#7C3AED' : '#666',
            }}>
              竖向
            </Typography>
          </Box>
        </Stack>
      </Box>

      {/* 文字效果 - 三Tab */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{
          mb: 1, fontWeight: 600, color: '#333', fontSize: '0.85rem',
        }}>
          文字效果
        </Typography>
        <Box sx={{
          display: 'flex', borderBottom: '1px solid #e8e8e8',
        }}>
          {effectTabs.map((tab) => (
            <Box
              key={tab.value}
              onClick={() => handleEffectTabChange(tab.value)}
              sx={{
                flex: 1, textAlign: 'center', py: 1, cursor: 'pointer',
                position: 'relative',
                color: activeEffectTab === tab.value ? '#1a1a1a' : '#999',
                fontWeight: activeEffectTab === tab.value ? 600 : 400,
                fontSize: '0.8rem',
                transition: 'color 0.2s',
                '&:hover': { color: activeEffectTab === tab.value ? '#1a1a1a' : '#666' },
              }}
            >
              {tab.label}
              {activeEffectTab === tab.value && (
                <Box sx={{
                  position: 'absolute', bottom: 0, left: '25%', right: '25%',
                  height: '2.5px', bgcolor: '#7C3AED', borderRadius: '2px 2px 0 0',
                }} />
              )}
            </Box>
          ))}
        </Box>
      </Box>

      {/* 字体选择网格 */}
      <Grid container spacing={1.2} sx={{ mb: 2.5 }}>
        {filteredFonts.map((font) => (
          <Grid item xs={4} key={font.id}>
            <FontPreviewCard
              font={font}
              isSelected={selectedFont?.id === font.id}
              direction={direction}
              previewText={previewText}
              onClick={() => onConfigChange({ ...config, selectedFont: font })}
            />
          </Grid>
        ))}
      </Grid>
      {filteredFonts.length === 0 && (
        <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.disabled', py: 3 }}>
          该分类暂无字体
        </Typography>
      )}

      {/* 生成按钮 */}
      <Box sx={{ position: 'relative' }}>
        <Button
          fullWidth variant="contained" size="large" onClick={onGenerate}
          disabled={loading || !text.trim() || !selectedFont}
          startIcon={loading ? null : <GenerateIcon />}
          sx={{
            background: loading ? '#e0e0e0' : 'linear-gradient(135deg, #7C3AED 0%, #A855F7 50%, #7C3AED 100%)',
            backgroundSize: loading ? 'auto' : '200% 200%',
            animation: loading ? 'none' : 'gradientShift 3s ease infinite',
            color: 'white', py: 1.3, borderRadius: 3, fontSize: '0.95rem', fontWeight: 700,
            boxShadow: loading ? 'none' : '0 4px 15px rgba(124,58,237,0.4)',
            textTransform: 'none',
            '@keyframes gradientShift': {
              '0%': { backgroundPosition: '0% 50%' },
              '50%': { backgroundPosition: '100% 50%' },
              '100%': { backgroundPosition: '0% 50%' },
            },
            '&:hover': {
              background: 'linear-gradient(135deg, #6D28D9 0%, #9333EA 100%)',
              boxShadow: '0 6px 20px rgba(124,58,237,0.5)',
            },
            '&:disabled': { background: '#e0e0e0', color: '#aaa', boxShadow: 'none' },
            transition: 'all 0.2s',
          }}
        >
          {loading ? 'AI 生成中...' : `立即生成 · 2积分`}
        </Button>

        {/* 积分折扣标签 */}
        <Box sx={{
          position: 'absolute', top: -8, right: 12,
          background: 'linear-gradient(135deg, #ff9500, #ff6b35)',
          color: 'white', fontSize: '0.65rem', fontWeight: 700,
          px: 1, py: 0.3, borderRadius: 1,
          boxShadow: '0 2px 8px rgba(255,107,53,0.3)',
          zIndex: 1,
        }}>
          积分消耗2.5折
        </Box>
      </Box>
    </Box>
  )
}

export default FontConfig
