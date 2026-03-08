import { Button, Stack } from '@mui/material';
import { Link } from 'react-router-dom';

const Nav = () => (
  <Stack direction="row" spacing={2}>
    <Button color="inherit" component={Link} to="/">Inicio</Button>
    <Button color="inherit" component={Link} to="/portfolio">Portfolio</Button>
    <Button color="inherit" component={Link} to="/experience">Experiencia</Button>
  </Stack>
);
export default Nav;