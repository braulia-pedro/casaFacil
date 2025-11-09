// src/app/views.tsx
import { SplashScreen } from "./components/SplashScreen";
import { LandingPage } from "./components/LandingPage";
import { AuthScreen } from "./components/AuthScreen";
import { PropertyDetails } from "./components/PropertyDetails";
import { Header } from "./components/Header";
import { BottomNavigation } from "./components/BottomNavigation";
import { SearchBar } from "./components/SearchBar";
import { PropertyCard } from "./components/PropertyCard";
import { FilterSheet } from "./components/FilterSheet";

export function AppViews(props: { setCurrentView?: any; appState?: any; isAuthenticated?: any; currentView?: any; selectedProperty?: any; filteredProperties?: any; handleSplashComplete?: any; handleGetStarted?: any; handleLogin?: any; handlePropertyClick?: any; handleFavoriteToggle?: any; handleBottomNavigation?: any; handleModeChange?: any; searchValue?: any; setSearchValue?: any; showFilters?: any; setShowFilters?: any; filters?: any; setFilters?: any; userMode?: any; }) {
  const {
    appState,
    isAuthenticated,
    currentView,
    selectedProperty,
    filteredProperties,
    handleSplashComplete,
    handleGetStarted,
    handleLogin,
    handlePropertyClick,
    handleFavoriteToggle,
    handleBottomNavigation,
    handleModeChange,
    searchValue,
    setSearchValue,
    showFilters,
    setShowFilters,
    filters,
    setFilters,
    userMode,
  } = props;

  if (appState === "splash") return <SplashScreen onComplete={handleSplashComplete} />;
  if (appState === "landing")
    return <LandingPage onGetStarted={handleGetStarted} onLogin={handleGetStarted} />;
  if (appState === "auth")
    return <AuthScreen onLogin={handleLogin} onBack={handleGetStarted} />;

  if (!isAuthenticated)
    return <LandingPage onGetStarted={handleGetStarted} onLogin={handleGetStarted} />;

  if (currentView === "details" && selectedProperty)
    return (
      <PropertyDetails
        property={selectedProperty}
        onBack={() => props.setCurrentView("list")}
        onFavoriteToggle={handleFavoriteToggle}
      />
    );

  return (
    <div className="min-h-screen bg-background">
      <BottomNavigation
        userMode={userMode}
        currentView={currentView}
        onNavigate={handleBottomNavigation}
      />

      <div className="md:ml-64">
        <Header onModeChange={handleModeChange} userMode={userMode} />
        <SearchBar
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onFiltersToggle={() => setShowFilters(true)}
        />

        <main className="p-4 pb-20 md:pb-4">
          <p className="text-muted-foreground mb-4">
            {filteredProperties.length} imóveis encontrados
          </p>

          <div className="grid gap-4">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                {...property}
                onClick={handlePropertyClick}
                onFavoriteToggle={handleFavoriteToggle}
              />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                Nenhum imóvel encontrado com os filtros aplicados.
              </p>
            </div>
          )}
        </main>

        <FilterSheet
          isOpen={showFilters}
          onClose={() => setShowFilters(false)}
          filters={filters}
          onFiltersChange={setFilters}
        />
      </div>
    </div>
  );
}
