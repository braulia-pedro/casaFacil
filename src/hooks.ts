// src/app/hooks.ts
import { useState } from "react";
import { mockProperties, mockOwnerProperties } from "./data";

export function useAppLogic() {
  const [appState, setAppState] = useState("splash");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userMode, setUserMode] = useState("client");
  const [currentView, setCurrentView] = useState("list");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchValue, setSearchValue] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [properties, setProperties] = useState(mockProperties);
  const [ownerProperties, setOwnerProperties] = useState(mockOwnerProperties);
  const [editingProperty, setEditingProperty] = useState(null);
  const [editingPayment, setEditingPayment] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: "1",
      type: "credit",
      cardNumber: "1234567812345678",
      cardHolder: "JOÃO SILVA",
      expiryDate: "12/25",
      brand: "Visa",
      isDefault: true,
    },
  ]);

  const [filters, setFilters] = useState({
    minPrice: 500,
    maxPrice: 10000,
    bedrooms: "any",
    bathrooms: "any",
    propertyType: "any",
  });

  // handlers agrupados
  const handleSplashComplete = () => setAppState("landing");
  const handleGetStarted = () => setAppState("auth");
  const handleLogin = (mode: string) => {
    setIsAuthenticated(true);
    setUserMode(mode);
    setAppState("app");
    setCurrentView(mode === "owner" ? "owner-dashboard" : "list");
  };
  const handleModeChange = (mode: string) => {
    setUserMode(mode);
    setCurrentView(mode === "owner" ? "owner-dashboard" : "list");
  };
  const handleBottomNavigation = (view: string) => setCurrentView(view);

  const handlePropertyClick = (id: string) => {
    const property = properties.find((p) => p.id === id);
    if (property) {
      setSelectedProperty(property);
      setCurrentView("details");
    }
  };

  const handleFavoriteToggle = (id: string) =>
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isFavorite: !p.isFavorite } : p))
    );

  const filteredProperties = properties.filter((p) => {
    const matchSearch =
      !searchValue ||
      p.title.toLowerCase().includes(searchValue.toLowerCase()) ||
      p.location.toLowerCase().includes(searchValue.toLowerCase());
    const matchPrice = p.price >= filters.minPrice && p.price <= filters.maxPrice;
    return matchSearch && matchPrice;
  });

  return {
    appState,
    isAuthenticated,
    userMode,
    currentView,
    selectedProperty,
    searchValue,
    showFilters,
    properties,
    ownerProperties,
    paymentMethods,
    editingPayment,
    editingProperty,
    filters,
    filteredProperties,

    // setters e handlers
    setSearchValue,
    setShowFilters,
    setFilters,
    handleSplashComplete,
    handleGetStarted,
    handleLogin,
    handleModeChange,
    handleBottomNavigation,
    handlePropertyClick,
    handleFavoriteToggle,
    setCurrentView,
  };
}
