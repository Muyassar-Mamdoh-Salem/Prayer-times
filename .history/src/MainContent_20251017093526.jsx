import React, { useState, useEffect } from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import Prayer from './components/Prayer';
import Box from '@mui/material/Box';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import axios from 'axios';
import moment from 'moment';
import Typography from '@mui/material/Typography';

const MainContent = () => {
  // State 
  const [timings, setTimings] = useState({
    Fajr: "05:32",
    Dhuhr: "12:40",
    Asr: "15:55",
    Maghrib: "18:22",
    Isha: "19:39",
  });
  const [timer, setTimer] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);

  // Date today 
  const [dateToday, setDateToday] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateToday(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Countdown timer for prayer
  const setupCountdownTimer = () => {
    const momentNow = moment();
    const prayerTimes = [
      { name: 'الفجر', time: moment(timings.Fajr, 'HH:mm') },
      { name: 'الظهر', time: moment(timings.Dhuhr, 'HH:mm') },
      { name: 'العصر', time: moment(timings.Asr, 'HH:mm') },
      { name: 'المغرب', time: moment(timings.Maghrib, 'HH:mm') },
      { name: 'العشاء', time: moment(timings.Isha, 'HH:mm') },
    ];

    const today = moment().startOf('day');
    prayerTimes.forEach(prayer => {
      prayer.time.hour(moment(timings[Object.keys(timings).find(key => prayer.name.includes(key.split(' ')[1] || key))], 'HH:mm').hour());
      prayer.time.minute(moment(timings[Object.keys(timings).find(key => prayer.name.includes(key.split(' ')[1] || key))], 'HH:mm').minute());
      if (prayer.time.isBefore(momentNow)) {
        prayer.time.add(1, 'day');
      }
    });

    let next = null;
    let minDiff = Infinity;
    prayerTimes.forEach(prayer => {
      if (prayer.time.isAfter(momentNow)) {
        const diff = prayer.time.diff(momentNow);
        if (diff < minDiff) {
          minDiff = diff;
          next = prayer;
        }
      }
    });

    if (next) {
      setNextPrayer(next.name);
      const duration = moment.duration(next.time.diff(momentNow));
      const hours = Math.floor(duration.asHours()).toString().padStart(2, '0');
      const minutes = duration.minutes().toString().padStart(2, '0');
      const seconds = duration.seconds().toString().padStart(2, '0');
      setTimer(`${hours}:${minutes}:${seconds}`);
    } else {
      setNextPrayer('الفجر غدًا');
      const fajrTomorrow = moment().add(1, 'day').hour(moment(timings.Fajr, 'HH:mm').hour()).minute(moment(timings.Fajr, 'HH:mm').minute());
      const duration = moment.duration(fajrTomorrow.diff(momentNow));
      const hours = Math.floor(duration.asHours()).toString().padStart(2, '0');
      const minutes = duration.minutes().toString().padStart(2, '0');
      const seconds = duration.seconds().toString().padStart(2, '0');
      setTimer(`${hours}:${minutes}:${seconds}`);
    }
  };

  useEffect(() => {
    setupCountdownTimer();
    const interval = setInterval(() => {
      console.log("calling timer");
      setupCountdownTimer();
    }, 1000);
    return () => clearInterval(interval);
  }, [timings]);

  const [selectedCity, setSelectedCity] = useState("Cairo");

  const cityNames = {
    Cairo: "القاهرة",
    Alexandria: "الإسكندرية",
    Aswan: "أسوان",
  };

  const getTimings = async (city) => {
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?country=EG&city=${city}`
      );
      setTimings(response.data.data.timings);
    } catch (error) {
      console.error("Error fetching timings:", error);
    }
  };

  useEffect(() => {
    getTimings(selectedCity);
  }, [selectedCity]);

  // Styled components
  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    padding: theme.spacing(2),
    textAlign: 'center',
    borderRadius: '8px',
    boxShadow: theme.shadows[3],
    transition: 'transform 0.3s ease-in-out',
    '&:hover': {
      transform: 'scale(1.02)',
    },
  }));

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  return (
    <Box sx={{ padding: { xs: 2, sm: 3, md: 4 }, bgcolor: 'background.default', minHeight: '100vh' }}>
      <Grid container spacing={2} justifyContent="center" alignItems="center">
        <Grid item xs={12} sm={6} md={4}>
          <Item>
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' }, mb: 1 }}>
              {dateToday.toLocaleString("ar-EG", {
                dateStyle: "full",
                timeStyle: "medium",
              })}
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '0.9rem', sm: '1rem' }, mb: 1 }}>
              {cityNames[selectedCity]}
            </Typography>
            <Typography variant="h5" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' }, color: 'primary.main' }}>
              {timer || "00:00:00"}
            </Typography>
          </Item>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Item>
            <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.25rem' }, mb: 1 }}>
              متبقي حتى صلاة {nextPrayer || "غير محدد"}
            </Typography>
            <Typography variant="h5" sx={{ fontSize: { xs: '1.2rem', sm: '1.5rem' }, color: 'secondary.main' }}>
              {timer || "00:00:00"}
            </Typography>
          </Item>
        </Grid>
      </Grid>

      <Box sx={{ my: 3, width: '100%', height: '1px', bgcolor: 'grey.300' }} />

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ my: 2 }}>
        <Prayer name="الفجر" time={timings.Fajr} image="src/assets/صلاة الفجر.jpeg" />
        <Prayer name="الظهر" time={timings.Dhuhr} image="src/assets/صلاة الظهر.jpeg" />
        <Prayer name="العصر" time={timings.Asr} image="src/assets/صلاة العصر.jpeg" />
        <Prayer name="المغرب" time={timings.Maghrib} image="src/assets/صلاة المغرب.jpeg" />
        <Prayer name="العشاء" time={timings.Isha} image="src/assets/صلاة العشاء.jpeg" />
      </Stack>

      {/* Select city */}
      <Stack direction="row" justifyContent="center" sx={{ mt: 3 }}>
        <Box sx={{ width: { xs: '100%', sm: '200px', md: '250px' } }}>
          <FormControl fullWidth variant="outlined">
            <Select
              value={selectedCity}
              onChange={handleCityChange}
              sx={{
                bgcolor: 'transparent',
                borderRadius: '8px',
                color: 'white',
                fontSize: { xs: '0.9rem', sm: '1rem' },
                '& .MuiSelect-select': {
                  py: 1,
                  textAlign: 'center',
                },
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'white',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'white',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: 'primary.main',
                },
                transition: 'all 0.3s ease-in-out',
              }}
            >
              <MenuItem value="Cairo" sx={{ justifyContent: 'center', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                القاهرة
              </MenuItem>
              <MenuItem value="Alexandria" sx={{ justifyContent: 'center', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                الإسكندرية
              </MenuItem>
              <MenuItem value="Aswan" sx={{ justifyContent: 'center', fontSize: { xs: '0.9rem', sm: '1rem' } }}>
                أسوان
              </MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Stack>
    </Box>
  );
};

export default MainContent;