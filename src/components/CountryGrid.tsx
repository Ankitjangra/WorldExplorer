
import React from "react";
import { Pagination } from "@mui/material";
import CountryCard from "./CountryCard";
import SkeletonCountryCard from "./SkeletonCountryCard";
import { Country } from "../types/Country";
import "../styles.css";

interface Props {
  countries: Country[];
  loading: boolean;
  onSelect: (country: Country) => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const CountryGrid: React.FC<Props> = ({
  countries,
  loading,
  onSelect,
  page,
  totalPages,
  onPageChange,
}) => {
  return (
    <>
      <div className="country-grid">
        {loading
          ? Array.from({ length: 12 }).map((_, i) => <SkeletonCountryCard key={i} />)
          : countries.map((c) => <CountryCard key={c.id} country={c} onClick={() => onSelect(c)} />)}
      </div>

      <Pagination
        sx={{ mt: 4 }}
        page={page}
        count={totalPages}
        onChange={(_, v) => onPageChange(v)}
        color="primary"
        shape="rounded"
      />
    </>
  );
};

export default CountryGrid;