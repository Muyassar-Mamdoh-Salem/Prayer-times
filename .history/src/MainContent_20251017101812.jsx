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

  useEffect(() => {
    const timer = setInterval(() => {
      setDateToday(new Date());
    }, 1000);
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

  const handleCityChange = (event) => {
    setSelectedCity(event.target.value);
  };

  return (
    <Box
      sx={{
        px: { xs: 2, sm: 3, md: 5 },
        py: { xs: 2, sm: 3 },
        textAlign: "center",
      }}
    >
      {/* الأعلى */}
      <Grid
        container
        spacing={2}
        justifyContent="center"
        alignItems="center"
        sx={{ mb: { xs: 2, sm: 3 } }}
      >
        <Grid item xs={12} sm={6}>
          <Box>
            <h2 style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>
              {dateToday.toLocaleString("ar-EG", {
                dateStyle: "full",
                timeStyle: "medium",
              })}
            </h2>
            <p style={{ fontSize: "clamp(0.9rem, 1.5vw, 1.2rem)" }}>
              {cityNames[selectedCity]}
            </p>
          </Box>
        </Grid>

        <Grid item xs={12} sm={6}>
          <Box>
            <h2 style={{ fontSize: "clamp(1rem, 2vw, 1.5rem)" }}>
              متبقي حتى صلاة {nextPrayer || "غير محدد"}
            </h2>
            <p style={{ fontSize: "clamp(1rem, 2vw, 1.4rem)", color: "#1976d2" }}>
              {timer || "00:00:00"}
            </p>
          </Box>
        </Grid>
      </Grid>

      <Box
        sx={{
          width: "100%",
          height: "1px",
          backgroundColor: "white",
          mb: { xs: 2, sm: 3 },
        }}
      />

      {/* صلوات */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 2, sm: 3 }}
        justifyContent="center"
        alignItems="center"
        sx={{
          flexWrap: "wrap",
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
        alignItems="center"
        sx={{ mt: { xs: 3, sm: 4 } }}
      >
        <Box sx={{ width: { xs: "80%", sm: "300px" } }}>
          <FormControl fullWidth variant="outlined">
            <Select
              value={selectedCity}
              onChange={handleCityChange}
              sx={{
                backgroundColor: "transparent",
                borderRadius: 1,
                color: "white",
                "& .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#1976d2" },
                "& .MuiSelect-select": { textAlign: "center", py: 1 },
              }}
            >
              <MenuItem value="Cairo" sx={{ justifyContent: "center" }}>القاهرة</MenuItem>
              <MenuItem value="Alexandria" sx={{ justifyContent: "center" }}>الإسكندرية</MenuItem>
              <MenuItem value="Aswan" sx={{ justifyContent: "center" }}>أسوان</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Stack>
    </Box>
  );
};

export default MainContent;
