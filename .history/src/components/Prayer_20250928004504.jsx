import React from 'react'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
const Prayer = () => {
    const MainContent = () => {
  
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));
  return (
    <div>
         <Item>Item 1</Item>
        <Item>Item 2</Item>
        <Item>Item 3</Item>
    </div>
  )
}

export default Prayer
