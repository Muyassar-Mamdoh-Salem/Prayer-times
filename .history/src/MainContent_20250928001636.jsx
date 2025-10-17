import React from 'react'
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import "./App.css"
const MainContent = () => {
  return (
    <div  style={{backgroundColor:"green"}}>
        <Grid container>
            <Grid xs={4} >
                <div>
                    <h2>4:20 |2023</h2>
                    <p>مكة المكرمة </p>
                  
                </div>
            </Grid>
            
              <Grid xs={4} >
                <div>
                    <h2>متبقى حتى صلاة العصر </h2>
                    <p>00:10:20</p>
                  
                </div>
            </Grid>

        </Grid>

    </div>
  )
}

export default MainContent
