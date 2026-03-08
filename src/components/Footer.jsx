import { Box, Typography, Container, Divider } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ py: 6, mt: 'auto', bgcolor: 'white' }}>
      <Container maxWidth="lg">
        <Divider sx={{ mb: 4 }} />
        <Typography variant="body2" color="text.secondary" align="center">
          &copy; {new Date().getFullYear()} Adam Abar. Todos los derechos reservados.
        </Typography>
        <Typography variant="body2" color="text.disabled" align="center" sx={{ mt: 1 }}>
          Desarrollado con React & Material UI
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
