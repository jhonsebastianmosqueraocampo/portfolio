import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { motion } from 'framer-motion'

const MotionBox = motion.create(Box)

export default function SectionHeading({ kicker, title, align = 'left' }) {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      sx={{ mb: 5, textAlign: align }}
    >
      <Typography
        variant="overline"
        sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 2 }}
      >
        {kicker}
      </Typography>
      <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
        {title}
      </Typography>
    </MotionBox>
  )
}
