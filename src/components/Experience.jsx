import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import Paper from '@mui/material/Paper'
import Chip from '@mui/material/Chip'
import { motion } from 'framer-motion'
import WorkRoundedIcon from '@mui/icons-material/WorkRounded'
import SectionHeading from './SectionHeading.jsx'
import { experience } from '../data/experience.js'

const MotionPaper = motion.create(Paper)

export default function Experience() {
  return (
    <Box id="experiencia" sx={{ py: { xs: 8, md: 12 } }}>
      <Container maxWidth="md">
        <SectionHeading kicker="Trayectoria" title="Experiencia profesional" />

        <Stack spacing={4} sx={{ position: 'relative' }}>
          <Box
            sx={{
              position: 'absolute',
              left: 19,
              top: 12,
              bottom: 12,
              width: 2,
              background: 'linear-gradient(180deg, #7C5CFF, #00D9C0)',
              opacity: 0.3,
              display: { xs: 'none', sm: 'block' },
            }}
          />
          {experience.map((job, i) => (
            <Box key={job.company} sx={{ display: 'flex', gap: 3 }}>
              <Box
                sx={{
                  display: { xs: 'none', sm: 'flex' },
                  flexShrink: 0,
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  alignItems: 'center',
                  justifyContent: 'center',
                  bgcolor: 'background.default',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  color: 'primary.main',
                  zIndex: 1,
                }}
              >
                <WorkRoundedIcon fontSize="small" />
              </Box>

              <MotionPaper
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                variant="outlined"
                sx={{ p: 3, borderRadius: 3, flex: 1 }}
              >
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={1}
                  sx={{ mb: 1, justifyContent: 'space-between', alignItems: { sm: 'center' } }}
                >
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {job.role}
                    </Typography>
                    <Typography variant="subtitle2" color="primary.main" sx={{ fontWeight: 600 }}>
                      {job.company}
                    </Typography>
                  </Box>
                  <Chip label={job.period} size="small" sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }} />
                </Stack>

                <Stack component="ul" spacing={1} sx={{ pl: 2.5, m: 0, mt: 2 }}>
                  {job.bullets.map((bullet, idx) => (
                    <Typography component="li" variant="body2" color="text.secondary" key={idx} sx={{ lineHeight: 1.7 }}>
                      {bullet}
                    </Typography>
                  ))}
                </Stack>
              </MotionPaper>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}
