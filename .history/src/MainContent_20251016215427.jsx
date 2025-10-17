import React, { useState, useEffect } from 'react'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Prayer from './components/Prayer';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios from 'axios';

const MainContent = () => {
  // State 
  const [timings, setTimings] = useState({
    Fajr: "04:20",
    Dhuhr: "11:50",
    Asr: "15:20",
    Maghrib: "18:03",
    Isha: "19:33"
  });
  // Date today 
  const [dateToday, setdateToday] = useState(new Date())
  useEffect(() => {

    const timer = setInterval(() => {
      setdateToday(new Date())
    }, 1000)
    return () => clearInterval(timer)
  })
  // عداد تنازلى للصلاة 
  useEffect(() => {
    setInterval(() => {
      console.log(new Date()-timings.city )
    }, 1000)
    return ()=>{
      import React, { useState, useEffect } from 'react'
import Grid from '@mui/material/Grid'
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Prayer from './components/Prayer';

import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios from 'axios';

const MainContent = () => {
  // State 
  const [timings, setTimings] = useState({
    Fajr: "04:20",
    Dhuhr: "11:50",
    Asr: "15:20",
    Maghrib: "18:03",
    Isha: "19:33"
  });
  // Date today 
  const [dateToday, setdateToday] = useState(new Date())
  useEffect(() => {

    const timer = setInterval(() => {
      setdateToday(new Date())
    }, 1000)
    return () => clearInterval(timer)
  })
  // عداد تنازلى للصلاة 
  useEffect(() => {
    setTimeout(() => {
      console.log(new Date()-timings.city )
    }, 1000)
  })

  const [selectedCity, setSelectedCity] = useState("Makkah");

  // Map for display names
  const cityNames = {
    Makkah: "مكة المكرمة",
    Riyadh: "الرياض",
    Madinah: "المدينة"
  };

  // function to fetch timings
  const getTimings = async (city) => {
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?country=SA&city=${city}`
      );
      setTimings(response.data.data.timings);
    } catch (error) {
      console.error("Error fetching timings:", error);
    }
  };

  // run when city changes
  useEffect(() => {
    getTimings(selectedCity);
  }, [selectedCity]);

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

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Grid container spacing={2} justifyContent="space-between" alignItems="center">
        <Grid item xs={6}>
          <div>
            <h2>{dateToday.toLocaleString("ar-Eg", {
              dateStyle: "full",
              timeStyle: "medium",
            })}</h2>
            <p>{cityNames[selectedCity]}</p>
          </div>
        </Grid>

        <Grid item xs={6}>
          <div>
            <h2>متبقى حتى صلاة العصر</h2>
            <p>00:10:20</p>
          </div>
        </Grid>
      </Grid>

      <div style={{ width: "100%", height: "1px", backgroundColor: "white" }}></div>

      <div>
        <Stack direction="row" spacing={2} justifyContent="space-around" sx={{ mt: 2 }}>
          <Prayer name="الفجر" time={timings.Fajr} image="src/assets/صلاة الفجر.jpeg" />
          <Prayer name="الظهر" time={timings.Dhuhr} image="src/assets/صلاة الظهر.jpeg" />
          <Prayer name="العصر" time={timings.Asr} image="src/assets/صلاة العصر.jpeg" />
          <Prayer name="المغرب" time={timings.Maghrib} image="src/assets/صلاة المغرب.jpeg" />
          <Prayer name="العشاء" time={timings.Isha} image="src/assets/صلاة العشاء.jpeg" />
        </Stack>

        {/* select city */}
        <Stack direction="row" spacing={2} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth variant="outlined">
              <Select
                value={selectedCity}
                onChange={handleCityChange}
                sx={{
                  mt: 2,
                  backgroundColor: "transparent",
                  borderRadius: 1,
                  color: "white",
                  textAlign: "center",
                  "& .MuiSelect-select": {
                    display: "flex",
                    justifyContent: "center",
                    textAlign: "center",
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
                <MenuItem value="Makkah" sx={{ justifyContent: "center" }}>مكة</MenuItem>
                <MenuItem value="Riyadh" sx={{ justifyContent: "center" }}>الرياض</MenuItem>
                <MenuItem value="Madinah" sx={{ justifyContent: "center" }}>المدينة</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Stack>
      </div>
    </div>
  );
};

export default MainContent;

    }
  })

  const [selectedCity, setSelectedCity] = useState("Makkah");

  // Map for display names
  const cityNames = {
    Makkah: "مكة المكرمة",
    Riyadh: "الرياض",
    Madinah: "المدينة"
  };

  // function to fetch timings
  const getTimings = async (city) => {
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?country=SA&city=${city}`
      );
      setTimings(response.data.data.timings);
    } catch (error) {
      console.error("Error fetching timings:", error);
    }
  };

  // run when city changes
  useEffect(() => {
    getTimings(selectedCity);
  }, [selectedCity]);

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

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Grid container spacing={2} justifyContent="space-between" alignItems="center">
        <Grid item xs={6}>
          <div>
            <h2>{dateToday.toLocaleString("ar-Eg", {
              dateStyle: "full",
              timeStyle: "medium",
            })}</h2>
            <p>{cityNames[selectedCity]}</p>
          </div>
        </Grid>

        <Grid item xs={6}>
          <div>
            <h2>متبقى حتى صلاة العصر</h2>
            <p>00:10:20</p>
          </div>
        </Grid>
      </Grid>

      <div style={{ width: "100%", height: "1px", backgroundColor: "white" }}></div>

      <div>
        <Stack direction="row" spacing={2} justifyContent="space-around" sx={{ mt: 2 }}>
          <Prayer name="الفجر" time={timings.Fajr} image="src/assets/صلاة الفجر.jpeg" />
          <Prayer name="الظهر" time={timings.Dhuhr} image="src/assets/صلاة الظهر.jpeg" />
          <Prayer name="العصر" time={timings.Asr} image="src/assets/صلاة العصر.jpeg" />
          <Prayer name="المغرب" time={timings.Maghrib} image="src/assets/صلاة المغرب.jpeg" />
          <Prayer name="العشاء" time={timings.Isha} image="src/assets/صلاة العشاء.jpeg" />
        </Stack>

        {/* select city */}
        <Stack direction="row" spacing={2} justifyContent="center" alignItems="center" sx={{ mt: 2 }}>
          <Box sx={{ minWidth: 120 }}>
            <FormControl fullWidth variant="outlined">
              <Select
                value={selectedCity}
                onChange={handleCityChange}
                sx={{
                  mt: 2,
                  backgroundColor: "transparent",
                  borderRadius: 1,
                  color: "white",
                  textAlign: "center",
                  "& .MuiSelect-select": {
                    display: "flex",
                    justifyContent: "center",
                    textAlign: "center",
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
                <MenuItem value="Makkah" sx={{ justifyContent: "center" }}>مكة</MenuItem>
                <MenuItem value="Riyadh" sx={{ justifyContent: "center" }}>الرياض</MenuItem>
                <MenuItem value="Madinah" sx={{ justifyContent: "center" }}>المدينة</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Stack>
      </div>
    </div>
  );
};

export default MainContent;
