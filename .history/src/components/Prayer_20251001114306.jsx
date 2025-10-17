import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function ImgMediaCard({name,time, image}) {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image={image}
      />
      <CardContent>
        <Typography gutterBottom variant="h3" component="div">
        {name style={{color:"red"}}}
        </Typography>
        <Typography variant="body4" sx={{ color: 'text.secondary' }}>
    {time}
        </Typography>
      </CardContent>
      
    </Card>
  );
}
