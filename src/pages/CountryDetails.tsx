import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Country } from "../types/Country";
import { Button } from "@mui/material";

const CountryDetails = () => {
  const { name } = useParams();
  const [country, setCountry] = useState<Country | null>(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("countries") || "[]");
    const found = data.find((c: Country) => c.name === name);
    setCountry(found);
  }, [name]);

  if (!country) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">
        <Button variant="outlined">← Back</Button>
      </Link>

      <h1>{country.name}</h1>
      <img src={country.flag} width="400" alt="" />

      <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
      <p><strong>Region:</strong> {country.region}</p>
      <p><strong>Sub-region:</strong> {country.subregion}</p>
      <p><strong>Capital:</strong> {country.capital}</p>
      <p><strong>Native Name:</strong> {country.nativeName}</p>
      <p><strong>Top Level Domain:</strong> {country?.topLevelDomain?.join(", ")}</p>
    </div>
  );
};

export default CountryDetails;