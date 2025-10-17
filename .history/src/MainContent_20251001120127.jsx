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
        transform: "translateX(0) translateY(-8px) scale(0.75)", // تطلع لفوق وقت الفوكس
      },
      "&.MuiFormLabel-filled": {
        color: "white",
        left: "0",
        transform: "translateX(0) translateY(-8px) scale(0.75)", // لو فيه قيمة مختارة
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

