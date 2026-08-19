import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import { motion } from 'framer-motion'
import CodeRoundedIcon from '@mui/icons-material/CodeRounded'
import StorageRoundedIcon from '@mui/icons-material/StorageRounded'
import DnsRoundedIcon from '@mui/icons-material/DnsRounded'
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded'
import BugReportRoundedIcon from '@mui/icons-material/BugReportRounded'
import BuildRoundedIcon from '@mui/icons-material/BuildRounded'
import SectionHeading from './SectionHeading.jsx'
import { skillGroups } from '../data/skills.js'

const ICONS = {
  'Frontend (fuerte)': CodeRoundedIcon,
  Backend: DnsRoundedIcon,
  'Backend (conocimientos)': DnsRoundedIcon,
  'Bases de datos': StorageRoundedIcon,
  'Pruebas y calidad': FactCheckRoundedIcon,
  'Herramientas y metodologías': BuildRoundedIcon,
}

const MotionPaper = motion.create(Paper)

export default function Skills() {
  return (
    <Box id="skills" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'action.hover' }}>
      <Container maxWidth="lg">
        <SectionHeading kicker="Habilidades" title="Con qué trabajo" />

        <Grid container spacing={3}>
          {skillGroups.map((group, i) => {
            const Icon = ICONS[group.category] ?? CodeRoundedIcon
            return (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={group.category}>
                <MotionPaper
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  variant="outlined"
                  sx={{ p: 3, height: '100%', borderRadius: 3 }}
                >
                  <Stack direction="row" spacing={1.5} sx={{ mb: 2, alignItems: 'center' }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: 'linear-gradient(135deg, #7C5CFF33, #00D9C033)',
                        color: 'primary.main',
                      }}
                    >
                      <Icon fontSize="small" />
                    </Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                      {group.category}
                    </Typography>
                  </Stack>
                  <Stack direction="row" gap={1} sx={{ flexWrap: 'wrap' }}>
                    {group.items.map((item) => (
                      <Chip key={item} label={item} size="small" variant="outlined" />
                    ))}
                  </Stack>
                </MotionPaper>
              </Grid>
            )
          })}
        </Grid>
      </Container>
    </Box>
  )
}
