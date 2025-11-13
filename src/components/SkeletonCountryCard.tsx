import { Skeleton, Card } from "@mui/material";
import "../styles.css";

const SkeletonCountryCard = () => {
  return (
    <Card className="country-card">
      <Skeleton variant="rectangular" height={180} />
      <div style={{ padding: 20 }}>
        <Skeleton width="60%" height={30} />
        <Skeleton width="80%" />
        <Skeleton width="50%" />
        <Skeleton width="40%" />
      </div>
    </Card>
  );
};

export default SkeletonCountryCard;