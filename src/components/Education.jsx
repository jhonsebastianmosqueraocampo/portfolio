import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import { motion } from 'framer-motion'
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded'
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded'
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded'
import SectionHeading from './SectionHeading.jsx'
import { education, languages, softSkills } from '../data/education.js'

const MotionPaper = motion.create(Paper)

export default function Education() {
  return (
    <Box id="educacion" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="lg">
        <SectionHeading kicker="Formación" title="Educación e idiomas" />

        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 4 }}>
            <MotionPaper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              variant="outlined"
              sx={{ p: 3, height: '100%', borderRadius: 3 }}
            >
              <SchoolRoundedIcon sx={{ color: 'primary.main', mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                Educación
              </Typography>
              <Stack spacing={2}>
                {education.map((item) => (
                  <Box key={item.degree}>
                    <Typography variant="body1" sx={{ fontWeight: 700, mb: 0.25 }}>
                      {item.degree}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {item.school}
                    </Typography>
                    <Chip
                      label={item.period}
                      size="small"
                      color={item.inProgress ? 'primary' : 'default'}
                      variant={item.inProgress ? 'filled' : 'outlined'}
                    />
                  </Box>
                ))}
              </Stack>
            </MotionPaper>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <MotionPaper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.08 }}
              variant="outlined"
              sx={{ p: 3, height: '100%', borderRadius: 3 }}
            >
              <TranslateRoundedIcon sx={{ color: 'primary.main', mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                Idiomas
              </Typography>
              <Stack spacing={1}>
                {languages.map((lang) => (
                  <Stack key={lang.name} direction="row" sx={{ justifyContent: 'space-between' }}>
                    <Typography variant="body2">{lang.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {lang.level}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </MotionPaper>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <MotionPaper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.16 }}
              variant="outlined"
              sx={{ p: 3, height: '100%', borderRadius: 3 }}
            >
              <PsychologyRoundedIcon sx={{ color: 'primary.main', mb: 1.5 }} />
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 1.5 }}>
                Habilidades blandas
              </Typography>
              <Stack direction="row" gap={0.75} sx={{ flexWrap: 'wrap' }}>
                {softSkills.map((skill) => (
                  <Chip key={skill} label={skill} size="small" variant="outlined" />
                ))}
              </Stack>
            </MotionPaper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}
