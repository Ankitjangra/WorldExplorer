// src/pages/Home.tsx
import React, { useEffect, useMemo, useState } from "react";
import { Box } from "@mui/material";
import { fetchCountries } from "../api/api";
import { Country } from "../types/Country";
import SearchBar from "../components/SearchBar";
import RegionFilter from "../components/RegionFilter";
import CountryGrid from "../components/CountryGrid";

const PAGE_SIZE = 12;

const Home: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [countries, setCountries] = useState<Country[]>([]);
  const [query, setQuery] = useState<string>("");
  const [region, setRegion] = useState<string>("All");
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetchCountries()
      .then((data: any) => {
        if (!mounted) return;
        setCountries(data);
      })
      .catch((err: any) => {
        console.error("Failed to fetch countries", err);
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, []);

  // computed filtered list
  const filtered = useMemo(() => {
    let list = countries;
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((c) => c.name.toLowerCase().includes(q));
    }
    if (region !== "All") {
      list = list.filter((c) => c.region === region);
    }
    return list;
  }, [countries, query, region]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageData = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  useEffect(() => {
    // if filters change, reset to page 1
    setPage(1);
  }, [query, region]);

  return (
    <Box sx={{ maxWidth: 1200, margin: "0 auto", px: 2 }}>
      <Box className="search-container">
        <SearchBar onSearch={(v) => setQuery(v)} />
        <RegionFilter value={region} onChange={(r) => setRegion(r)} />
      </Box>

      <CountryGrid
        countries={pageData}
        loading={loading}
        onSelect={() => {}}
        page={page}
        totalPages={totalPages}
        onPageChange={(p) => setPage(p)}
      />
    </Box>
  );
};

export default Home;