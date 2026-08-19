import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import { motion } from 'framer-motion'
import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import GitHubIcon from '@mui/icons-material/GitHub'
import SectionHeading from './SectionHeading.jsx'
import { profile } from '../data/profile.js'

const MotionPaper = motion.create(Paper)

export default function Contact() {
  return (
    <Box id="contacto" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="sm">
        <SectionHeading kicker="Contacto" title="Hablemos" align="center" />

        <MotionPaper
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          variant="outlined"
          sx={{
            p: { xs: 3, md: 5 },
            borderRadius: 4,
            textAlign: 'center',
            background: 'linear-gradient(135deg, #7C5CFF0f, #00D9C00f)',
          }}
        >
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            ¿Buscas un desarrollador full stack con foco en React y React Native para tu equipo? Escríbeme, con
            gusto conversamos sobre tu proyecto o vacante.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3, justifyContent: 'center' }}>
            <Button variant="contained" size="large" startIcon={<EmailRoundedIcon />} component="a" href={`mailto:${profile.email}`}>
              Enviar email
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<WhatsAppIcon />}
              component="a"
              href={`https://wa.me/${profile.phone.replace(/[^\d]/g, '')}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </Button>
          </Stack>

          <Stack direction="row" spacing={3} sx={{ justifyContent: 'center', flexWrap: 'wrap' }}>
            <Typography variant="body2" color="text.secondary">
              {profile.email}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {profile.phone}
            </Typography>
          </Stack>

          <Button
            component="a"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            startIcon={<GitHubIcon />}
            sx={{ mt: 2 }}
          >
            github.com/jhonsebastianmosqueraocampo
          </Button>
        </MotionPaper>
      </Container>
    </Box>
  )
}
