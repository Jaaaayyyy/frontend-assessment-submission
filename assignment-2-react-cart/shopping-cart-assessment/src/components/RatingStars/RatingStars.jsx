import React from "react";
import Rating from "@mui/material/Rating";

export default function StarRating({ value = 0, size = "small" }) {
  const safe = Math.max(0, Math.min(5, Number(value) || 0));

  return <Rating value={safe} precision={0.1} readOnly size={size} />;
}
