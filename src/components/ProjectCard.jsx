import Box from '@mui/material/Box'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Chip from '@mui/material/Chip'
import Stack from '@mui/material/Stack'
import Button from '@mui/material/Button'
import { motion } from 'framer-motion'
import GitHubIcon from '@mui/icons-material/GitHub'
import LaunchRoundedIcon from '@mui/icons-material/LaunchRounded'
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded'
import ScheduleRoundedIcon from '@mui/icons-material/ScheduleRounded'
import PhoneIphoneRoundedIcon from '@mui/icons-material/PhoneIphoneRounded'
import ShopRoundedIcon from '@mui/icons-material/ShopRounded'

const MotionPaper = motion.create(Paper)

export default function ProjectCard({ project, index }) {
  const isDone = project.status === 'done'
  const isMobileApp = project.stack.includes('React Native')

  return (
    <MotionPaper
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      variant="outlined"
      sx={{
        p: 3,
        borderRadius: 3,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: (theme) => `0 16px 40px ${theme.palette.mode === 'dark' ? '#00000066' : '#00000022'}`,
          borderColor: 'primary.main',
        },
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: isDone ? 'linear-gradient(90deg, #7C5CFF, #00D9C0)' : 'transparent',
        }}
      />

      <Stack direction="row" sx={{ mb: 1.5, justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {project.title}
            </Typography>
            {isMobileApp && <PhoneIphoneRoundedIcon fontSize="small" sx={{ color: 'text.secondary' }} />}
          </Stack>
          <Typography variant="body2" color="text.secondary">
            {project.subtitle}
          </Typography>
        </Box>

        <Chip
          size="small"
          icon={isDone ? <CheckCircleRoundedIcon fontSize="small" /> : <ScheduleRoundedIcon fontSize="small" />}
          label={isDone ? 'Completado' : 'En construcción'}
          color={isDone ? 'secondary' : 'default'}
          variant={isDone ? 'filled' : 'outlined'}
          sx={{ fontWeight: 600, flexShrink: 0 }}
        />
      </Stack>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7, flexGrow: 1 }}>
        {project.description}
      </Typography>

      {project.note && (
        <Chip
          size="small"
          icon={<ShopRoundedIcon fontSize="small" />}
          label={project.note}
          color="secondary"
          variant="outlined"
          sx={{ mb: 2, alignSelf: 'flex-start', fontWeight: 600 }}
        />
      )}

      {project.highlights?.length > 0 && (
        <Stack direction="row" gap={0.75} sx={{ mb: 2, flexWrap: 'wrap' }}>
          {project.highlights.map((highlight) => (
            <Chip
              key={highlight}
              label={highlight}
              size="small"
              variant="outlined"
              color="primary"
              sx={{ borderColor: 'primary.main', bgcolor: 'transparent' }}
            />
          ))}
        </Stack>
      )}

      <Stack direction="row" gap={0.75} sx={{ mb: 2, flexWrap: 'wrap' }}>
        {project.stack.map((tech) => (
          <Chip key={tech} label={tech} size="small" variant="outlined" sx={{ borderColor: 'divider' }} />
        ))}
      </Stack>

      <Stack direction="row" spacing={1.5}>
        <Button
          size="small"
          variant="outlined"
          startIcon={<GitHubIcon />}
          disabled={!project.links.repo}
          component={project.links.repo ? 'a' : 'button'}
          href={project.links.repo ?? undefined}
          target={project.links.repo ? '_blank' : undefined}
          rel="noreferrer"
        >
          Código
        </Button>
        <Button
          size="small"
          variant="contained"
          startIcon={<LaunchRoundedIcon />}
          disabled={!project.links.demo}
          component={project.links.demo ? 'a' : 'button'}
          href={project.links.demo ?? undefined}
          target={project.links.demo ? '_blank' : undefined}
          rel="noreferrer"
        >
          Demo
        </Button>
      </Stack>
    </MotionPaper>
  )
}
