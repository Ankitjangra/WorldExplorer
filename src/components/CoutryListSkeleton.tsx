import React from "react";
import { Box } from "@mui/material";
import SkeletonCountryCard from "./SkeletonCountryCard";

interface Props {
  count?: number;
}

const CountryListSkeleton: React.FC<Props> = ({ count = 12 }) => {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 4,
        gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
        paddingTop: 3,
      }}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonCountryCard key={idx} />
      ))}
    </Box>
  );
};

export default CountryListSkeleton;