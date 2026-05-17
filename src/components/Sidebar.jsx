import React from 'react'
import { Box, List, ListItem, ListItemIcon, ListItemText, Paper, useTheme, Tooltip } from '@mui/material'
import { TextFields as TextIcon, Image as ImageIcon, FormatSize as FontIcon, Brush as LogoIcon, AutoFixHigh as PosterIcon, Layers as LayerIcon, ChevronLeft as CollapseIcon } from '@mui/icons-material'

const menuItems = [
  { label: '文生图', icon: <TextIcon />, active: false },
  { label: '图生图', icon: <ImageIcon />, active: false },
  { label: 'AI字体', icon: <FontIcon />, active: true },
  { label: 'logo', icon: <LogoIcon />, active: false },
  { label: 'AI海报', icon: <PosterIcon />, active: false },
  { label: '素材分层', icon: <LayerIcon />, active: false },
]

function Sidebar({ collapsed, onToggle }) {
  return (
    <Paper
      elevation={0}
      sx={{
        width: collapsed ? 72 : 200,
        minWidth: collapsed ? 72 : 200,
        height: '100%',
        borderRadius: 0,
        borderRight: '1px solid',
        borderColor: 'divider',
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        transition: 'width 0.2s, min-width 0.2s',
        overflow: 'hidden',
      }}
    >
      {/* 折叠按钮 */}
      <Box sx={{ display: 'flex', justifyContent: collapsed ? 'center' : 'flex-end', p: 1 }}>
        <CollapseIcon
          onClick={onToggle}
          sx={{
            cursor: 'pointer', color: 'text.secondary',
            transform: collapsed ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.2s', fontSize: 20,
          }}
        />
      </Box>

      {/* 菜单列表 */}
      <List sx={{ px: 1, flex: 1 }}>
        {menuItems.map((item) => {
          const content = (
            <ListItem
              sx={{
                borderRadius: 2, mb: 0.5, py: 1.2, px: collapsed ? 1.5 : 2,
                justifyContent: collapsed ? 'center' : 'flex-start',
                bgcolor: item.active ? 'primary.50' : 'transparent',
                color: item.active ? 'primary.700' : 'text.secondary',
                cursor: 'pointer',
                '&:hover': { bgcolor: item.active ? 'primary.100' : 'action.hover' },
              }}
            >
              <ListItemIcon sx={{
                minWidth: collapsed ? 'auto' : 36,
                color: item.active ? 'primary.700' : 'inherit',
                justifyContent: 'center',
              }}>
                {item.icon}
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: item.active ? 600 : 400 }}
                />
              )}
            </ListItem>
          )

          return collapsed ? (
            <Tooltip key={item.label} title={item.label} placement="right" arrow>
              {content}
            </Tooltip>
          ) : (
            <React.Fragment key={item.label}>{content}</React.Fragment>
          )
        })}
      </List>
    </Paper>
  )
}

export default Sidebar
