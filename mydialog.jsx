import Box from '@mui/material/Box'
import machine from './machine.jpg.jpeg';
import logo from './logo.png';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';

const brown = '#7a3e1d';
const cream = '#fbf5ee';

const features = [
  { icon: '🌿', text: 'Démarche écoresponsable' },
  { icon: '☕', text: 'Cafés torréfiés artisanalement' },
  { icon: '🤝', text: 'Qualité & convivialité' },
  { icon: '🏢', text: 'Solutions sur mesure' },
];

export default function CoffeeLoader({ open, onClose, progress }) {
 const done = progress >= 100;
    return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      slotProps={{ paper: { sx: { bgcolor: cream, borderRadius: 4 } } }}
    >
      <IconButton
        onClick={onClose}
        sx={{ position: 'absolute', top: 12, right: 12 }}
      >
        <CloseIcon />
      </IconButton>

      <DialogTitle>
        <Stack direction="row" spacing={2} alignItems="center">
          <img src={logo} alt="Litha Espresso" height={70} />
          <span>Le spécialiste de la solution café en entreprise</span>
        </Stack>
      </DialogTitle>

      <DialogContent sx={{ textAlign: 'center' }}>
        <Box sx={{ position: 'relative', display: 'inline-block' }}>
  <img src={machine} alt="machine" width={250} style={{ display: 'block' }} />
  <Box
    sx={{
      position: 'absolute',
      left: '49%',
      top: '53%',
      width: '33%',
      height: '24%',
      bgcolor: '#050401',
      transformOrigin: 'top',
      transform: 'scaleY(' + (1 - progress / 100) + ')',
      transition: 'transform 0.3s',
    }}
  />
</Box>

        <DialogContentText
          sx={{ color: brown, fontWeight: 'bold', fontSize: 24, my: 1 }}
        >
          {done ? 'Votre café est prêt ☕' : 'Votre café se prépare...'}
        </DialogContentText>

        <Stack direction="row" spacing={2} alignItems="center">
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              flexGrow: 1,
              height: 12,
              borderRadius: 6,
              bgcolor: '#eadbc8',
              '& .MuiLinearProgress-bar': { bgcolor: brown },
            }}
          />
          <Typography>{Math.round(progress)}%</Typography>
        </Stack>

        <Typography sx={{ fontStyle: 'italic', mt: 1 }}>
          Profitez de cette pause café !
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mt: 3 }}>
          {features.map((f) => (
            <Stack key={f.text} direction="row" spacing={1} alignItems="center">
              <span>{f.icon}</span>
              <Typography variant="body2">{f.text}</Typography>
            </Stack>
          ))}
        </Stack>
      </DialogContent>

      <DialogActions>
        {done &&(
        <Button onClick={onClose} sx={{ color: brown }}>Déguster</Button>
        )}
      </DialogActions>
    </Dialog>
  );
}