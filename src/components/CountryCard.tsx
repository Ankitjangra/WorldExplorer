import React from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { Country } from "../types/Country";
import "../styles.css";

interface Props {
  country: Country;
  onClick: () => void;
}

const CountryCard: React.FC<Props> = ({ country, onClick }) => {
  return (
    <Card className="country-card" onClick={onClick}>
      <img src={country.flag} alt={`${country.name} flag`} />
      <CardContent className="content">
        <Typography variant="h6" fontWeight={700}>
          {country.name}
        </Typography>

        <Typography><strong>Population:</strong> {country.population.toLocaleString()}</Typography>
        <Typography><strong>Region:</strong> {country.region}</Typography>
        <Typography><strong>Capital:</strong> {country.capital}</Typography>
      </CardContent>
    </Card>
  );
};

export default CountryCard;