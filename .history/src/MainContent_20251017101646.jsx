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

const MainContent = () => {
  const [timings, setTimings] = useState({
    Fajr: "05:32",
    Dhuhr: "12:40",
    Asr: "15:55",
    Maghrib: "18:22",
    Isha: "19:39",
  });
  const [timer, setTimer] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const [dateToday, setDateToday] = useState(new Date());
  const [selectedCity, setSelectedCity] = useState("Cairo");

  const cityNames = {
    Cairo: "القاهرة",
    Alexandria: "الإسكندرية",
    Aswan: "أسوان",
  };

  useEffect(() => {
    const timer = setInterval(() => setDateToday(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const setupCountdownTimer = () => {
    const momentNow = moment();
    const prayerTimes = [
      { name: 'الفجر', time: moment(timings.Fajr, 'HH:mm') },
      { name: 'الظهر', time: moment(timings.Dhuhr, 'HH:mm') },
      { name: 'العصر', time: moment(timings.Asr, 'HH:mm') },
      { name: 'المغرب', time: moment(timings.Maghrib, 'HH:mm') },
      { name: 'العشاء', time: moment(timings.Isha, 'HH:mm') },
    ];

    let next = null;
    let minDiff = Infinity;

    prayerTimes.forEach(prayer => {
      if (prayer.time.isBefore(momentNow)) prayer.time.add(1, 'day');
      const diff = prayer.time.diff(momentNow);
      if (diff < minDiff) {
        minDiff = diff;
        next = prayer;
      }
    });

    if (next) {
      setNextPrayer(next.name);
      const duration = moment.duration(next.time.diff(momentNow));
      const hours = String(Math.floor(duration.asHours())).padStart(2, '0');
      const minutes = String(duration.minutes()).padStart(2, '0');
      const seconds = String(duration.seconds()).padStart(2, '0');
      setTimer(`${hours}:${minutes}:${seconds}`);
    }
  };

  useEffect(() => {
    setupCountdownTimer();
    const interval = setInterval(setupCountdownTimer, 1000);
    return () => clearInterval(interval);
  }, [timings]);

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

  const handleCityChange = (event) => setSelectedCity(event.target.value);

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    padding: theme.spacing(2),
    textAlign: 'center',
    borderRadius: '8px',
    boxShadow: theme.shadows[3],
  }));

  return (
    <Box
      sx={{
        p: { xs: 2, sm: 3, md: 4 },
        bgcolor: 'background.default',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* التاريخ والعداد */}
      <Grid
        container
        spacing={{ xs: 2, sm: 3 }}
        justifyContent="center"
        alignItems="center"
        sx={{ width: '100%', maxWidth: 1200 }}
      >
        <Grid item xs={12} sm={6} md={4}>
          <Item>
            <h2
              style={{
                fontSize: '1.1rem',
                marginBottom: '0.5rem',
                wordBreak: 'break-word',
              }}
            >
              {dateToday.toLocaleString('ar-EG', {
                dateStyle: 'full',
                timeStyle: 'medium',
              })}
            </h2>
            <p style={{ fontSize: '1rem', margin: '0.5rem 0' }}>
              {cityNames[selectedCity]}
            </p>
          </Item>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Item>
            <h2
              style={{
                fontSize: '1.2rem',
                color: '#1976d2',
                marginBottom: '0.5rem',
              }}
            >
              متبقي حتى صلاة {nextPrayer || 'غير محدد'}
            </h2>
            <p
              style={{
                fontSize: '1.4rem',
                color: '#d81b60',
                margin: 0,
                fontWeight: 'bold',
              }}
            >
              {timer || '00:00:00'}
            </p>
          </Item>
        </Grid>
      </Grid>

      {/* فاصل */}
      <Box
        sx={{
          my: { xs: 2, sm: 3 },
          width: '100%',
          maxWidth: 1200,
          height: '1px',
          bgcolor: 'grey.300',
        }}
      />

      {/* بطاقات الصلوات */}
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={{ xs: 2, sm: 3, md: 4 }}
        justifyContent="center"
        alignItems="center"
        flexWrap="wrap"
        sx={{
          width: '100%',
          maxWidth: 1200,
          mb: { xs: 3, sm: 4 },
        }}
      >
        <Prayer name="الفجر" time={timings.Fajr} image="src/assets/صلاة الفجر.jpeg" />
        <Prayer name="الظهر" time={timings.Dhuhr} image="src/assets/صلاة الظهر.jpeg" />
        <Prayer name="العصر" time={timings.Asr} image="src/assets/صلاة العصر.jpeg" />
        <Prayer name="المغرب" time={timings.Maghrib} image="src/assets/صلاة المغرب.jpeg" />
        <Prayer name="العشاء" time={timings.Isha} image="src/assets/صلاة العشاء.jpeg" />
      </Stack>

      {/* اختيار المدينة */}
      <Stack
        direction="row"
        justifyContent="center"
        sx={{
          mt: { xs: 2, sm: 3 },
          width: '100%',
          maxWidth: { xs: '90%', sm: 300, md: 400 },
        }}
      >
        <FormControl variant="outlined" sx={{ width: '100%' }}>
          <Select
            value={selectedCity}
            onChange={handleCityChange}
            sx={{
              bgcolor: '#ffffff10',
              borderRadius: '8px',
              color: 'white',
              fontSize: { xs: '0.9rem', sm: '1rem' },
              '& .MuiSelect-select': {
                py: { xs: 1, sm: 1.5 },
                textAlign: 'center',
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'white',
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1976d2',
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1976d2',
              },
            }}
          >
            <MenuItem value="Cairo">القاهرة</MenuItem>
            <MenuItem value="Alexandria">الإسكندرية</MenuItem>
            <MenuItem value="Aswan">أسوان</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Box>
  );
};

export default MainContent;
