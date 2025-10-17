  import React from 'react'
  import Grid from '@mui/material/Grid'
  import Stack from '@mui/material/Stack';
  import Paper from '@mui/material/Paper';
  import { styled } from '@mui/material/styles';
  import Prayer from './components/Prayer';

  // select 
  import Box from '@mui/material/Box';
  import InputLabel from '@mui/material/InputLabel';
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
      setAge(event.target.value);}
  // select city 
  
    return (
      <div style={{  padding: "20px" }}>
        <Grid container spacing={2} justifyContent="space-between" alignItems="center">
          
          <Grid item xs={6}>
            <div >
              <h2>4:20 | 2023</h2>
              <p>مكة المكرمة</p>
            </div>
          </Grid>

          <Grid item xs={6}>
            <div >
              <h2>متبقى حتى صلاة العصر</h2>
              <p>00:10:20</p>
            </div>
          </Grid>

        </Grid>
        <div style={{ width:"100%", height:"1px",backgroundColor:"white"}}> </div>
            <div>
        <Stack direction="row" spacing={2} justifyContent="space-around" alignItems="center" sx={{ mt: 2 }}>
          <Prayer name="الفجر" time="04:10"image="src\assets\صلاة الفجر.jpeg"/>
          <Prayer name="الظهر" time="05:10" image="src\assets\صلاة الظهر.jpeg"/>
          <Prayer  name="العصر" time="06:10" image="src\assets\صلاة العصر.jpeg"/>
          <Prayer   name="المغرب" time="08:10"image="src\assets\صلاة المغرب.jpeg"/>
          <Prayer   name="العشاء" time="09:10" image="src\assets\صلاة العشاء.jpeg" />
        </Stack >

        {/* selec city  */}
        <Stack direction="row" spacing={2} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
    <Box sx={{ minWidth: 120 }}>
  <FormControl fullWidth variant="outlined">
  <InputLabel
    id="demo-simple-select-label"
    sx={{
      color: "white",
      left: "50%",
      transform: "translateX(-50%)", // تبقى في النص
      "&.Mui-focused": {
        color: "white",
        left: "0",
        // transform: "translateX(0) translateY(-8px) scale(0.75)", // تطلع لفوق وقت الفوكس
      },
      "&.MuiFormLabel-filled": {
        color: "white",
        left: "0",
        // transform: "translateX(0) translateY(-8px) scale(0.75)", // لو فيه قيمة مختارة
      },
    }}
  >
    المدينة
  </InputLabel>

  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={age}
    onChange={handleChange}
    sx={{
      mt: 2,
      backgroundColor: "transparent",
      borderRadius: 1,
      color: "white",
      textAlign: "center",
      "& .MuiSelect-select": {
        textAlign: "center",
        paddingTop: "8px",
        paddingBottom: "8px",
      },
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
    <MenuItem value={10}>مكة</MenuItem>
    <MenuItem value={20}>الرياض</MenuItem>
    <MenuItem value={30}>المدينة</MenuItem>
  </Select>
</FormControl>


      </Box>

        </Stack>
      </div>

      </div>

    )
  }


  export default MainContent
