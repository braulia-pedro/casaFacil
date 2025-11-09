import { useState } from "react";

export function useFilters() {
  const [filters, setFilters] = useState({
    minPrice: 0,
    maxPrice: 999999,
    bedrooms: "any",
    bathrooms: "any",
    propertyType: "any"
  });

  return { filters, setFilters };
}