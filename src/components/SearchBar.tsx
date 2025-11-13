import React, { useCallback } from "react";
import { TextField } from "@mui/material";
import debounce from "lodash.debounce";
import "../styles.css";

interface Props {
  onSearch: (value: string) => void;
}

const SearchBar: React.FC<Props> = ({ onSearch }) => {
  const debouncedSearch = useCallback(
    debounce((value: string) => onSearch(value), 300),
    []
  );

  return (
    <div className="search-box">
      <TextField
        fullWidth
        placeholder="Search for a country..."
        variant="standard"
        onChange={(e) => debouncedSearch(e.target.value)}
        InputProps={{
          disableUnderline: true,
          sx: { padding: "6px 4px" },
        }}
      />
    </div>
  );
};

export default SearchBar;