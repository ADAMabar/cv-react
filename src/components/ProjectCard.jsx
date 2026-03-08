import { useState } from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Box, Chip, CardActions } from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import LaunchIcon from '@mui/icons-material/Launch';

const ProjectCard = ({ title, description, image, link, tags }) => {
  const [liked, setLiked] = useState(false);

  return (
    <Card sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: '0.3s',
      '&:hover': { transform: 'translateY(-5px)', boxShadow: 6 },
      borderRadius: 3
    }}>
      <CardMedia component="img" height="180" image={image} alt={title} />
      <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 0.5, mb: 1 }}>
          {tags.map(tag => (
            <Chip key={tag} label={tag} size="small" variant="outlined" color="primary" />
          ))}
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
        <Button
          variant="contained"
          size="small"
          href={link}
          target="_blank"
          startIcon={<LaunchIcon />}
        >
          Código
        </Button>
        <Button
          size="small"
          color={liked ? "secondary" : "inherit"}
          onClick={() => setLiked(!liked)}
          sx={{ minWidth: 'auto', ml: 1 }}
        >
          {liked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </Button>
      </CardActions>
    </Card>
  );
};

export default ProjectCard;
