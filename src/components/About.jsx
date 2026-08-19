import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading.jsx'
import { profile } from '../data/profile.js'

const MotionPaper = motion.create(Paper)

export default function About() {
  return (
    <Box id="sobre-mi" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <SectionHeading kicker="Sobre mí" title="Quién soy y qué hago" />

        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem', lineHeight: 1.8, mb: 6 }}>
          {profile.summary}
        </Typography>

        <Grid container spacing={2}>
          {profile.stats.map((stat, i) => (
            <Grid size={{ xs: 6, md: 3 }} key={stat.label}>
              <MotionPaper
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                variant="outlined"
                sx={{ p: 3, textAlign: 'center', height: '100%', borderRadius: 3 }}
              >
                <Typography
                  variant="h4"
                  sx={{
                    background: 'linear-gradient(90deg, #7C5CFF, #00D9C0)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    mb: 0.5,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </MotionPaper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
