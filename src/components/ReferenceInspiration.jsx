import React, { useState, useMemo, useEffect, useRef } from 'react'
import { Box, Typography, Chip, Grid, Card, CardContent, IconButton, Tooltip } from '@mui/material'
import { ContentCopy as CopyIcon } from '@mui/icons-material'
import { inspirationList, fontList } from '../mock/fonts'
import { loadFont } from '../utils/fontLoader'
import { renderText } from '../utils/fontGenerator'

const filterOptions = [
  { value: 'all', label: '全部' },
  { value: 'calligraphy', label: '书法体' },
  { value: 'modern', label: '现代体' },
  { value: 'artistic', label: '艺术体' },
]

const styleColors = {
  calligraphy: { bg: '#8D6E63', color: 'white' },
  modern: { bg: '#546E7A', color: 'white' },
  artistic: { bg: '#EC407A', color: 'white' },
}

function InspirationCard({ item, onApply }) {
  const canvasRef = useRef(null)
  const font = fontList[item.fontIndex] || fontList[0]
  const [imgUrl, setImgUrl] = useState(null)
  const loadedRef = useRef(false)

  useEffect(() => {
    if (!font?.fontKey || loadedRef.current) return
    loadedRef.current = true
    loadFont(font.fontKey).then(() => {
      renderText({
        text: item.text,
        fontFamily: font.fontFamily,
        direction: item.direction,
        effects: [item.style === 'calligraphy' ? '书法体' : item.style === 'modern' ? '现代体' : '艺术体'],
        canvasWidth: 300,
        canvasHeight: 200,
      }).then(url => setImgUrl(url))
    })
  }, [font?.fontKey, item.text, item.direction, item.style])

  return (
    <Card sx={{
      borderRadius: 3, overflow: 'hidden', cursor: 'pointer',
      transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
      border: '1px solid', borderColor: 'divider',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 40px rgba(0,0,0,0.12)' },
    }} onClick={() => onApply(item, font)}>
      <Box sx={{
        height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center',
        bgcolor: item.bgColor, position: 'relative', overflow: 'hidden',
      }}>
        {imgUrl ? (
          <img src={imgUrl} alt={item.text} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <Typography sx={{
            fontFamily: font.fontFamily, fontSize: item.direction === 'vertical' ? '2.2rem' : '2rem',
            fontWeight: 700, color: item.textColor,
            writingMode: item.direction === 'vertical' ? 'vertical-rl' : 'horizontal-tb',
            letterSpacing: '0.1em', textShadow: '1px 1px 3px rgba(0,0,0,0.15)',
          }}>
            {item.text}
          </Typography>
        )}
      </Box>
      <CardContent sx={{ p: 1.5, '&:last-child': { pb: 1.5 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
          <Typography variant="body2" sx={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, mr: 1 }}>
            {item.text}
          </Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            <Chip label={styleColors[item.style] ? (item.style === 'calligraphy' ? '书法' : item.style === 'modern' ? '现代' : '艺术') : item.style}
              size="small" sx={{ height: 20, fontSize: '0.65rem', fontWeight: 600, ...styleColors[item.style] }} />
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1, mr: 1 }}>
            {font.name} · {item.subStyle}
          </Typography>
          <Tooltip title="应用到配置">
            <IconButton size="small" sx={{ width: 28, height: 28, color: 'primary.main' }}
              onClick={(e) => { e.stopPropagation(); onApply(item, font) }}>
              <CopyIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  )
}

function ReferenceInspiration({ filter, onFilterChange, onApply }) {
  const filtered = useMemo(() => {
    if (filter === 'all') return inspirationList
    return inspirationList.filter(item => item.style === filter)
  }, [filter])

  return (
    <Box sx={{ flex: 1, overflow: 'auto' }}>
      <Box sx={{ display: 'flex', gap: 0.5, mb: 2, flexWrap: 'wrap' }}>
        {filterOptions.map((opt) => (
          <Chip key={opt.value} label={opt.label} onClick={() => onFilterChange(opt.value)}
            sx={{
              px: 1.5, fontWeight: filter === opt.value ? 700 : 400,
              bgcolor: filter === opt.value ? 'primary.main' : 'white',
              color: filter === opt.value ? 'white' : 'text.secondary',
              border: '1px solid', borderColor: filter === opt.value ? 'primary.main' : 'divider',
              cursor: 'pointer', transition: 'all 0.2s',
              '&:hover': { bgcolor: filter === opt.value ? 'primary.dark' : 'grey.50' },
            }}
          />
        ))}
      </Box>
      <Grid container spacing={1.5}>
        {filtered.map((item) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.id}>
            <InspirationCard item={item} onApply={onApply} />
          </Grid>
        ))}
      </Grid>
      {filtered.length === 0 && (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="body1" sx={{ color: 'text.disabled' }}>暂无此分类的参考灵感</Typography>
        </Box>
      )}
    </Box>
  )
}

export default ReferenceInspiration
