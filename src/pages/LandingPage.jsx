import { Container, Typography, Box, Button, Stack, Avatar, List, ListItem, ListItemText, Paper } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function LandingPage() {
  return (
    <Container maxWidth="md">
      <Box sx={{
        minHeight: '50vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        bgcolor: '#f8fafd',
        borderRadius: 4,
        mt: 4,
        p: 4,
        boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
      }}>
        <Avatar
          src="https://github.com/ADAMabar.png"
          sx={{ width: 140, height: 140, mb: 3, border: '4px solid white', boxShadow: 3 }}
        />
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Hola, soy Adam
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
          Desarrollador de Software en formación
        </Typography>

        <Stack direction="row" spacing={2}>
          <Button
            variant="contained"
            startIcon={<GitHubIcon />}
            href="https://github.com/ADAMabar"
            target="_blank"
            size="large"
          >
            GitHub
          </Button>
          <Button
            variant="outlined"
            startIcon={<LinkedInIcon />}
            href="#"
            size="large"
          >
            LinkedIn
          </Button>
        </Stack>
      </Box>

      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom fontWeight="medium">
          Sobre mí
        </Typography>
        <Typography variant="body1" sx={{ fontSize: '1.1rem', color: 'text.secondary', mb: 4, maxWidth: '700px', mx: 'auto' }}>
          Soy un estudiante apasionado por la tecnología, con experiencia sólida en desarrollo backend
          utilizando Java y Laravel. Mi formación se complementa con experiencia real en la gestión
          de negocios, lo que me aporta una visión práctica para resolver problemas de manera eficiente.
        </Typography>

        <Paper elevation={0} sx={{ p: 4, bgcolor: '#fdfdfd', borderRadius: 3, border: '1px solid #eee', maxWidth: '600px', mx: 'auto' }}>
          <Typography variant="h5" gutterBottom color="primary">
            Habilidades destacadas
          </Typography>
          <List>
            <ListItem sx={{ textAlign: 'center' }}>
              <ListItemText
                primary="Desarrollo Backend"
                secondary="Java, PHP y Framework Laravel"
              />
            </ListItem>
            <ListItem sx={{ textAlign: 'center' }}>
              <ListItemText
                primary="Bases de Datos"
                secondary="Gestión y diseño de BD relacionales (MySQL)"
              />
            </ListItem>
            <ListItem sx={{ textAlign: 'center' }}>
              <ListItemText
                primary="Resolución de Problemas"
                secondary="Atención al cliente y optimización de procesos"
              />
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Container>
  );
}
