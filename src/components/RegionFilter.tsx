import React from "react";
import { MenuItem, TextField } from "@mui/material";
import "../styles.css";

const regions = ["All", "Africa", "Americas", "Asia", "Europe", "Oceania"];

interface Props {
  value: string;
  onChange: (region: string) => void;
}

const RegionFilter: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="region-filter">
      <TextField
        select
        fullWidth
        variant="standard"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        InputProps={{ disableUnderline: true }}
      >
        {regions.map((r) => (
          <MenuItem key={r} value={r}>
            {r}
          </MenuItem>
        ))}
      </TextField>
    </div>
  );
};

export default RegionFilter;