import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Stack from '@mui/material/Stack'
import IconButton from '@mui/material/IconButton'
import GitHubIcon from '@mui/icons-material/GitHub'
import EmailRoundedIcon from '@mui/icons-material/EmailRounded'
import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <Box component="footer" sx={{ py: 4, borderTop: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} {profile.name}. Hecho con React y Material UI.
          </Typography>
          <Stack direction="row" spacing={1}>
            <IconButton size="small" component="a" href={profile.github} target="_blank" rel="noreferrer">
              <GitHubIcon fontSize="small" />
            </IconButton>
            <IconButton size="small" component="a" href={`mailto:${profile.email}`}>
              <EmailRoundedIcon fontSize="small" />
            </IconButton>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
