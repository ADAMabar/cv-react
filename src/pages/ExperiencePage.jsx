import { Container, Typography, Box, Stack } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import SchoolIcon from '@mui/icons-material/School';
import ExperienceItem from '../components/ExperienceItem';

export default function ExperiencePage() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Experiencia y Educación
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Trayectoria profesional y formación académica
        </Typography>
      </Box>

      {/* AQUI VOY A PONER EL TRABAJO */}
      <Box sx={{ mb: 6 }}>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mb: 3 }}>
          <BusinessIcon color="primary" fontSize="large" />
          <Typography variant="h4" fontWeight="medium">Experiencia Laboral</Typography>
        </Stack>

        <ExperienceItem
          role="Atención al cliente"
          place="Bazar Familiar"
          dates="2020 - Actualidad"
          details="Gestión de inventario, resolución de incidencias y control de caja."
        />
      </Box>

      {/* Y AQUI LOS ESTUDIOS */}
      <Box>
        <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mb: 3 }}>
          <SchoolIcon color="primary" fontSize="large" />
          <Typography variant="h4" fontWeight="medium">Formación Académica</Typography>
        </Stack>

        <ExperienceItem
          role="Grado Superior DAW"
          place="IES Desarrollo"
          dates="2024 - 2026"
          details="Especialización en Desarrollo de Aplicaciones Web"
        />
      </Box>
    </Container>
  );
}
