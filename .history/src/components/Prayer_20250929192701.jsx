import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

export default function ImgMediaCard() {
  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        component="img"
        alt="green iguana"
        height="140"
        image="src/assets/صلاة الفجر.jpeg"
      />np
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         الفجر
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
        04:10
        </Typography>
      </CardContent>
      
    </Card>
  );
}
