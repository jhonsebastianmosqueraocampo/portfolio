import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import { projects } from '../data/projects.js'

export default function Projects() {
  return (
    <Box id="proyectos" sx={{ py: { xs: 8, md: 12 }, bgcolor: 'action.hover' }}>
      <Container maxWidth="lg">
        <SectionHeading kicker="Proyectos" title="Cosas que he construido" />

        <Typography variant="body2" color="text.secondary" sx={{ mb: 5, maxWidth: 640 }}>
          Mimis y la plataforma de gestión de procesos son proyectos reales que desarrollé de principio a fin. Los
          demás son proyectos de práctica en React que construí uno a uno para mostrar distintos patrones de UI e
          interacción.
        </Typography>

        <Grid container spacing={3}>
          {projects.map((project, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={project.id}>
              <ProjectCard project={project} index={i} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  )
}
