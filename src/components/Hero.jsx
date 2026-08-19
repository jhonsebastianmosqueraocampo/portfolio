import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Chip from '@mui/material/Chip'
import IconButton from '@mui/material/IconButton'
import { motion } from 'framer-motion'
import GitHubIcon from '@mui/icons-material/GitHub'
import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { profile } from '../data/profile.js'

const MotionBox = motion.create(Box)

export default function Hero() {
  return (
    <Box
      id="inicio"
      sx={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        pt: { xs: 10, md: 0 },
      }}
    >
      {/* decorative gradient blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          right: '-10%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #7C5CFF55, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: 480,
          height: 480,
          borderRadius: '50%',
          background: 'radial-gradient(circle, #00D9C044, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <MotionBox initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Chip
            label="Disponible para nuevos proyectos"
            color="secondary"
            variant="outlined"
            sx={{ mb: 3, fontWeight: 600, borderColor: 'secondary.main' }}
          />

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.4rem', sm: '3.2rem', md: '4rem' },
              lineHeight: 1.1,
              mb: 2,
            }}
          >
            Hola, soy{' '}
            <Box
              component="span"
              sx={{
                background: 'linear-gradient(90deg, #7C5CFF, #00D9C0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {profile.name.split(' ').slice(0, 2).join(' ')}
            </Box>
          </Typography>

          <Typography variant="h5" color="text.secondary" sx={{ mb: 1, fontWeight: 500 }}>
            {profile.roles.join(' · ')}
          </Typography>

          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 560, mx: 'auto', mb: 4 }}>
            {profile.tagline}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4, justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForwardRoundedIcon />}
              onClick={() => document.getElementById('proyectos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver proyectos
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<DownloadRoundedIcon />}
              component="a"
              href="/CV_JhonSebastian_Mosquera.pdf"
              download
            >
              Descargar CV
            </Button>
          </Stack>

          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center' }}>
            <IconButton component="a" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </IconButton>
            <IconButton component="a" href={`mailto:${profile.email}`} aria-label="Email">
              <EmailRoundedIcon />
            </IconButton>
            <IconButton
              component="a"
              href={`https://wa.me/${profile.phone.replace(/[^\d]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon />
            </IconButton>
          </Stack>
        </MotionBox>
      </Container>
    </Box>
  )
}
