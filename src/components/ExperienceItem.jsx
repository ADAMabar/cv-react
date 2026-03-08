import { Paper, Typography, Box, Divider } from '@mui/material';

// Componente básico que recibe props para mostrar información de experiencia o educación
const ExperienceItem = ({ role, place, dates, details }) => {
    return (
        <Paper elevation={3} sx={{ p: 4, mb: 3, borderRadius: 3, textAlign: 'center', bgcolor: '#fafafa' }}>
            <Typography variant="h5" fontWeight="bold">{role}</Typography>
            <Typography variant="subtitle1" color="primary" sx={{ mb: 1 }}>
                {place} | {dates}
            </Typography>
            {details && (
                <>
                    <Divider sx={{ my: 2, width: '50%', mx: 'auto' }} />
                    <Box sx={{ display: 'inline-block', textAlign: 'left' }}>
                        <Typography variant="body1">
                            {details}
                        </Typography>
                    </Box>
                </>
            )}
        </Paper>
    );
};

export default ExperienceItem;
