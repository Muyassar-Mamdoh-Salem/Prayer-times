import React from 'react'
import Grid from '@mui/material/Grid'

const MainContent = () => {
  return (
    <div style={{ backgroundColor: "green", padding: "20px" }}>
      <Grid container spacing={2} justifyContent="space-between" alignItems="center">
        
        <Grid item xs={4}>
          <div style={{ backgroundColor: "white", padding: "10px" }}>
            <h2>4:20 | 2023</h2>
            <p>مكة المكرمة</p>
          </div>
        </Grid>

        <Grid item xs={4}>
          <div style={{ backgroundColor: "white", padding: "10px" }}>
            <h2>متبقى حتى صلاة العصر</h2>
            <p>00:10:20</p>
          </div>
        </Grid>

      </Grid>
    </div>
  )
}

export default MainContent
