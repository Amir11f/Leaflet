import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Button from "@mui/material/Button";

export default function ItemCard({ item, onClose }) {
  if (!item) return null;
  return (
    <Card sx={{ minWidth: 280, backgroundColor: "#f5f5f5",  textAlign:'right' , position:"relative" , top:'4rem'} }>
      <CardContent>
        <Typography variant="h6">{item.name}</Typography>
        <Typography variant="subtitle2" color="text.secondary">
          {item.category}
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          {item.short}
        </Typography>
        <Typography variant="caption" display="block" sx={{ mt: 1 }}>
          {item.address}
        </Typography>
        <Typography variant="caption" display="block">
          {`lat: ${item.lat.toFixed(5)} lng: ${item.lng.toFixed(5)}`}
        </Typography>
      </CardContent>
      <CardActions>
        <Button variant="contained" size="small" onClick={onClose}>
          بستن
        </Button>
      </CardActions>
    </Card>
  );
}
