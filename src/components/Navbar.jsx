import { useEffect, useState } from 'react'
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import Drawer from '@mui/material/Drawer'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import useScrollTrigger from '@mui/material/useScrollTrigger'
import useMediaQuery from '@mui/material/useMediaQuery'
import { useTheme, alpha } from '@mui/material/styles'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded'
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded'
import { useColorMode } from '../theme.js'

const NAV_ITEMS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'skills', label: 'Skills' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'educacion', label: 'Educación' },
  { id: 'contacto', label: 'Contacto' },
]

export default function Navbar() {
  const theme = useTheme()
  const { mode, toggleColorMode } = useColorMode()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('sobre-mi')
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 24 })

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setOpen(false)
  }

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: trigger ? alpha(theme.palette.background.default, 0.75) : 'transparent',
        backdropFilter: trigger ? 'blur(14px)' : 'none',
        borderBottom: trigger ? `1px solid ${alpha(theme.palette.text.primary, 0.08)}` : '1px solid transparent',
        transition: 'all 0.25s ease',
      }}
    >
      <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, md: 3 } }}>
        <Typography
          variant="h6"
          onClick={() => scrollTo('inicio')}
          sx={{
            flexGrow: 1,
            fontFamily: '"Poppins", sans-serif',
            fontWeight: 700,
            cursor: 'pointer',
            background: 'linear-gradient(90deg, #7C5CFF, #00D9C0)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          JS.dev
        </Typography>

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 0.5, alignItems: 'center' }}>
            {NAV_ITEMS.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                sx={{
                  color: active === item.id ? 'primary.main' : 'text.secondary',
                  fontWeight: active === item.id ? 700 : 500,
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}

        <IconButton onClick={toggleColorMode} sx={{ ml: 1 }} aria-label="Cambiar tema">
          {mode === 'dark' ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
        </IconButton>

        {isMobile && (
          <IconButton onClick={() => setOpen(true)} sx={{ ml: 0.5 }} aria-label="Abrir menú">
            <MenuIcon />
          </IconButton>
        )}
      </Toolbar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 240, pt: 2 }} role="presentation">
          <List>
            {NAV_ITEMS.map((item) => (
              <ListItemButton key={item.id} onClick={() => scrollTo(item.id)} selected={active === item.id}>
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
