import { Container, Typography, Grid, Box } from '@mui/material';
import ProjectCard from '../components/ProjectCard';
import proyectosData from '../data/projects.json';

export default function PortfolioPage() {
  return (
    <Container sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h3" fontWeight="bold" gutterBottom>
          Mis Proyectos
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Una selección de mis trabajos (cargados dinámicamente desde JSON)
        </Typography>
      </Box>

      <Grid container spacing={4} justifyContent="center">
        {proyectosData.map((pro, index) => (
          <Grid item key={pro.id || index} xs={12} sm={6} md={5} lg={4}>
            <ProjectCard {...pro} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
