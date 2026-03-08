import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <AppBar position="static" color="default" elevation={1} sx={{ bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" component="div" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            ADAM | CV
          </Typography>
          <Box>
            <Button component={Link} to="/" color="inherit">Inicio</Button>
            <Button component={Link} to="/portfolio" color="inherit">Portafolio</Button>
            <Button component={Link} to="/experience" color="inherit">Experiencia</Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
