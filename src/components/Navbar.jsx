import React, { useState } from 'react'
import { AppBar, Toolbar, Typography, Button, Box, Avatar, Chip, Container, Menu, MenuItem, ListItemIcon, ListItemText, Divider } from '@mui/material'
import { Home as HomeIcon, Lightbulb as IdeaIcon, Image as ImageIcon, Draw as DrawIcon, AutoFixHigh as AIIcon, CardMembership as VipIcon, AccountCircle as UserIcon, Menu as DropdownIcon, MoreVert as MoreIcon } from '@mui/icons-material'

const navItems = [
  { label: '首页', icon: <HomeIcon fontSize="small" /> },
  { label: '概念创意', icon: <IdeaIcon fontSize="small" /> },
  { label: '素材图片', icon: <ImageIcon fontSize="small" /> },
  { label: '制作图纸', icon: <DrawIcon fontSize="small" /> },
  { label: 'AI改图', icon: <AIIcon fontSize="small" /> },
  { label: 'AI工具', icon: <AIIcon fontSize="small" /> },
]

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(null)
  const [moreMenu, setMoreMenu] = useState(null)

  return (
    <AppBar
      position="static"
      sx={{
        background: 'white',
        color: 'text.primary',
        boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        zIndex: 1100,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 1, md: 2 } }}>
        <Toolbar disableGutters sx={{ minHeight: { xs: 56, md: 64 } }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', mr: { xs: 1, md: 3 }, flexShrink: 0 }}>
            <Typography
              variant="h5"
              sx={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #A855F7 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 900,
                letterSpacing: 0.5,
                fontSize: { xs: '1.1rem', md: '1.4rem' },
                whiteSpace: 'nowrap',
              }}
            >
              贺彩AI版权字体
            </Typography>
          </Box>

          {/* 桌面端导航菜单 */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5, flex: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.label}
                startIcon={item.icon}
                sx={{
                  color: 'text.secondary',
                  '&:hover': { color: 'primary.main', bgcolor: 'primary.50' },
                  fontWeight: 500, fontSize: '0.875rem', px: 1.5, py: 1, borderRadius: 2,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* 右侧信息 */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, md: 1.5 }, ml: 'auto', flexShrink: 0 }}>
            {/* 桌面端 */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1.5 }}>
              <Chip
                icon={<VipIcon sx={{ fontSize: 16, color: '#f59e0b !important' }} />}
                label="会员中心"
                size="small"
                sx={{ bgcolor: 'warning.50', color: 'warning.700', fontWeight: 600, fontSize: '0.75rem', '& .MuiChip-label': { px: 1 } }}
              />
              <Chip
                label="1280 积分"
                size="small"
                sx={{ bgcolor: 'primary.50', color: 'primary.700', fontWeight: 600, fontSize: '0.75rem' }}
              />
              <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.100', color: 'primary.700', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 600 }}>
                <UserIcon fontSize="small" />
              </Avatar>
            </Box>

            {/* 移动端菜单按钮 */}
            <IconButton sx={{ display: { md: 'none' } }} onClick={(e) => setMobileMenu(e.currentTarget)}>
              <DropdownIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      {/* 移动端下拉菜单 */}
      <Menu
        anchorEl={mobileMenu}
        open={Boolean(mobileMenu)}
        onClose={() => setMobileMenu(null)}
        PaperProps={{ sx: { width: 200, borderRadius: 2 } }}
      >
        {navItems.map((item, i) => (
          <React.Fragment key={item.label}>
            <MenuItem onClick={() => setMobileMenu(null)} sx={{ borderRadius: 1 }}>
              <ListItemIcon sx={{ minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.875rem' }} />
            </MenuItem>
            {i === navItems.length - 1 && <Divider />}
          </React.Fragment>
        ))}
        <MenuItem onClick={() => setMobileMenu(null)}>
          <ListItemIcon sx={{ minWidth: 36 }}><VipIcon fontSize="small" sx={{ color: '#f59e0b' }} /></ListItemIcon>
          <ListItemText primary="会员中心" primaryTypographyProps={{ fontSize: '0.875rem' }} />
        </MenuItem>
        <MenuItem onClick={() => setMobileMenu(null)}>
          <ListItemIcon sx={{ minWidth: 36 }}><UserIcon fontSize="small" /></ListItemIcon>
          <ListItemText primary="个人中心" primaryTypographyProps={{ fontSize: '0.875rem' }} />
        </MenuItem>
      </Menu>
    </AppBar>
  )
}

export default Navbar
