<FormControl fullWidth variant="outlined">
  {/* هنا نخلي InputLabel موجود بس متخفي عشان يربط الـ Select */}
  <InputLabel
    id="demo-simple-select-label"
    sx={{ display: "none" }}
  >
    المدينة
  </InputLabel>

  <Select
    labelId="demo-simple-select-label"
    id="demo-simple-select"
    value={age}
    onChange={handleChange}
    displayEmpty
    sx={{
      mt: 2,
      backgroundColor: "transparent",
      borderRadius: 1,
      color: "white",
      textAlign: "center",
      "& .MuiSelect-select": {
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
    {/* placeholder جوه البوكس */}
    <MenuItem value="" disabled>
      <em style={{ color: "white" }}>المدينة</em>
    </MenuItem>

    <MenuItem value={10}>مكة</MenuItem>
    <MenuItem value={20}>الرياض</MenuItem>
    <MenuItem value={30}>المدينة</MenuItem>
  </Select>
</FormControl>
