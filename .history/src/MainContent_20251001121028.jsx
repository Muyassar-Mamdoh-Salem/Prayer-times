import React from 'react'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Prayer from './components/Prayer';

// select 
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';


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

  const [age, setAge] = React.useState('');

  const handleChange = (event) => {
    setAge(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Grid container spacing={2} justifyContent="space-between" alignItems="center">
        <Grid item xs={6}>
          <div>
            <h2>4:20 | 2023</h2>
            <p>مكة المكرمة</p>
          </div>
        </Grid>

        <Grid item xs={6}>
          <div>
            <h2>متبقى حتى صلاة العصر</h2>
            <p>00:10:20</p>
          </div>
        </Grid>
      </Grid>

      <div style={{ width: "100%", height: "1px", backgroundColor: "white" }}> </div>

      <div>
        <Stack direction="row" spacing={2} justifyContent="space-around" alignItems="center" sx={{ mt: 2 }}>
          <Prayer name="الفجر" time="04:10" image="src/assets/صلاة الفجر.jpeg" />
          <Prayer name="الظهر" time="05:10" image="src/assets/صلاة الظهر.jpeg" />
          <Prayer name="العصر" time="06:10" image="src/assets/صلاة العصر.jpeg" />
          <Prayer name="المغرب" time="08:10" image="src/assets/صلاة المغرب.jpeg" />
          <Prayer name="العشاء" time="09:10" image="src/assets/صلاة العشاء.jpeg" />
        </Stack >

        {/* select city */}
        <Stack direction="row" spacing={2} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth variant="outlined">
              <Select
                value={age}
                onChange={handleChange}
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return <em style={{ color: "white" }}>المدينة</em>;
                  }
                  return selected;
                }}
                sx={{
                  backgroundColor: "transparent",
                  borderRadius: 1,
                  color: "white",
                  textAlign: "center",
                  "& .MuiSelect-icon": { color: "white" }, // السهم أبيض
                  "& .MuiOutlinedInput-notchedOutline": {
                    borderColor: "white",
                  },
                  "&:hover .MuiOutlinedInput-notchedOutline": {
                    borderColor: "white",
                  },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                    borderColor: "white",
                  },
                }}
              >
                <MenuItem value="مكة">مكة</MenuItem>
                <MenuItem value="الرياض">الرياض</MenuItem>
                <MenuItem value="المدينة">المدينة</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Stack>
      </div>
    </div>
  )
}

export default MainContent
