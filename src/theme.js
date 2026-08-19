import { createContext, useMemo, useState, useEffect, useContext } from 'react'
import { createTheme } from '@mui/material/styles'

export const ColorModeContext = createContext({ mode: 'dark', toggleColorMode: () => {} })

export const useColorMode = () => useContext(ColorModeContext)

const getInitialMode = () => {
  if (typeof window === 'undefined') return 'dark'
  const stored = window.localStorage.getItem('color-mode')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

export const useColorModeProvider = () => {
  const [mode, setMode] = useState(getInitialMode)

  useEffect(() => {
    window.localStorage.setItem('color-mode', mode)
  }, [mode])

  const colorMode = useMemo(
    () => ({
      mode,
      toggleColorMode: () => setMode((prev) => (prev === 'light' ? 'dark' : 'light')),
    }),
    [mode],
  )

  return colorMode
}

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: { main: '#7C5CFF', light: '#A98BFF', dark: '#5B3DE0' },
      secondary: { main: '#00D9C0' },
      background:
        mode === 'dark'
          ? { default: '#0B0D17', paper: '#12142280' }
          : { default: '#F7F7FB', paper: '#FFFFFF' },
      text:
        mode === 'dark'
          ? { primary: '#F2F2F7', secondary: '#9A9AB0' }
          : { primary: '#14141F', secondary: '#5B5B72' },
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: '"Inter", "Poppins", system-ui, sans-serif',
      h1: { fontFamily: '"Poppins", sans-serif', fontWeight: 700 },
      h2: { fontFamily: '"Poppins", sans-serif', fontWeight: 700 },
      h3: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
      h4: { fontFamily: '"Poppins", sans-serif', fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 999, paddingLeft: 20, paddingRight: 20 },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: { borderRadius: 8, fontWeight: 500 },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: { backgroundImage: 'none' },
        },
      },
    },
  })
