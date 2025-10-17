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
import moment from 'moment'; // تأكد إنك مثبت moment.js

const MainContent = () => {
  // State 
  const [timings, setTimings] = useState({
    Fajr: "05:32",    // قيم ابتدائية للقاهرة اليوم
    Dhuhr: "12:40",
    Asr: "15:55",
    Maghrib: "18:22",
    Isha: "19:39",
  });
  const [timer, setTimer] = useState(null); // لتخزين الوقت المتبقي
  const [nextPrayer, setNextPrayer] = useState(null); // لتخزين اسم الصلاة القادمة

  // Date today 
  const [dateToday, setDateToday] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateToday(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // عداد تنازلي للصلاة 
  const setupCountdownTimer = () => {
    const momentNow = moment();
    const prayerTimes = [
      { name: 'الفجر', time: moment(timings.Fajr, 'HH:mm') },
      { name: 'الظهر', time: moment(timings.Dhuhr, 'HH:mm') },
      { name: 'العصر', time: moment(timings.Asr, 'HH:mm') },
      { name: 'المغرب', time: moment(timings.Maghrib, 'HH:mm') },
      { name: 'العشاء', time: moment(timings.Isha, 'HH:mm') },
    ];

    // تحقق إذا كان وقت الصلاة اليوم أم غدًا
    const today = moment().startOf('day');
    prayerTimes.forEach(prayer => {
      prayer.time.hour(moment(timings[Object.keys(timings).find(key => prayer.name.includes(key.split(' ')[1] || key))], 'HH:mm').hour());
      prayer.time.minute(moment(timings[Object.keys(timings).find(key => prayer.name.includes(key.split(' ')[1] || key))], 'HH:mm').minute());
      if (prayer.time.isBefore(momentNow)) {
        prayer.time.add(1, 'day'); // إذا مر وقت الصلاة، نضيف يوم
      }
    });

    // إيجاد الصلاة القادمة (الأقرب بعد الوقت الحالي)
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
      // حساب الوقت المتبقي
      const duration = moment.duration(next.time.diff(momentNow));
      const hours = Math.floor(duration.asHours()).toString().padStart(2, '0');
      const minutes = duration.minutes().toString().padStart(2, '0');
      const seconds = duration.seconds().toString().padStart(2, '0');
      setTimer(`${hours}:${minutes}:${seconds}`);
    } else {
      setNextPrayer('الفجر غدًا');
      // حساب حتى الفجر غدًا
      const fajrTomorrow = moment().add(1, 'day').hour(moment(timings.Fajr, 'HH:mm').hour()).minute(moment(timings.Fajr, 'HH:mm').minute());
      const duration = moment.duration(fajrTomorrow.diff(momentNow));
      const hours = Math.floor(duration.asHours()).toString().padStart(2, '0');
      const minutes = duration.minutes().toString().padStart(2, '0');
      const seconds = duration.seconds().toString().padStart(2, '0');
      setTimer(`${hours}:${minutes}:${seconds}`);
    }
  };

  useEffect(() => {
    setupCountdownTimer(); // تشغيل الدالة فورًا
    const interval = setInterval(() => {
      // console.log("calling timer");
      setupCountdownTimer();
    }, 1000); // كل ثانية

    return () => clearInterval(interval); // تنظيف الـ interval
  }, [timings]); // تحديث عند تغيير أوقات الصلوات

  const [selectedCity, setSelectedCity] = useState("Cairo"); // الافتراضي القاهرة

  // Map for display names
  const cityNames = {
    Cairo: "القاهرة",
    Alexandria: "الإسكندرية",
    Aswan: "أسوان",
  };

  // function to fetch timings
  const getTimings = async (city) => {
    try {
      const response = await axios.get(
        `https://api.aladhan.com/v1/timingsByCity?country=EG&city=${city}` // غيرت إلى EG لمصر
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
            <h2>
              {dateToday.toLocaleString("ar-EG", {
                dateStyle: "full",
                timeStyle: "medium",
              })}
            </h2>
            <p>{cityNames[selectedCity]}</p>
            {/* <h2>{timer || "00:00:00"}</h2> */}
          </div>
        </Grid>

        <Grid item xs={6}>
          <div>
            <h2>متبقي حتى صلاة {nextPrayer || "غير محدد"}</h2>
            <p>{timer || "00:00:00"}</p>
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
                <MenuItem value="Cairo" sx={{ justifyContent: "center" }}>القاهرة</MenuItem>
                <MenuItem value="Alexandria" sx={{ justifyContent: "center" }}>الإسكندرية</MenuItem>
                <MenuItem value="Aswan" sx={{ justifyContent: "center" }}>أسوان</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Stack>
      </div>
    </div>
  );
};

export default MainContent;