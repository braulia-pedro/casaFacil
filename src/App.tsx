import { useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { LandingPage } from "./components/LandingPage";
import { AuthScreen } from "./components/AuthScreen";
import { Header } from "./components/Header";
import { SearchBar } from "./components/SearchBar";
import { PropertyCard } from "./components/PropertyCard";
import { PropertyDetails } from "./components/PropertyDetails";
import { FilterSheet } from "./components/FilterSheet";
import { UserProfile } from "./components/UserProfile";
import { AddPaymentMethod } from "./components/AddPaymentMethod";
import { OwnerDashboard } from "./components/OwnerDashboard";
import { AddProperty } from "./components/AddProperty";
import { BottomNavigation } from "./components/BottomNavigation";
import { FavoritesView } from "./components/FavoritesView";
import { MessagesView } from "./components/MessagesView";
import { CandidatesView } from "./components/CandidatesView";
import { MyPropertiesView } from "./components/MyPropertiesView";

// Mock data for properties
const mockProperties = [
  {
    id: "1",
    title: "Casa Moderna no Centro",
    location: "Rua da India, São Paulo",
    price: 32000,
    rating: 4.8,
    reviews: 24,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1OTQ5NzY0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    type: "Casa",
    description: "Casa moderna com acabamento de primeira qualidade, localizada no coração da cidade. Possui cozinha planejada, área de lazer completa e garagem para 2 carros. Próxima a escolas, supermercados e transporte público.",
    amenities: ["Wi-Fi", "Estacionamento", "Pet-friendly", "Piscina"],
    isFavorite: true
  },
  {
    id: "2",
    title: "Apartamento Luxuoso",
    location: "Talatona",
    price: 4500,
    rating: 4.9,
    reviews: 18,
    imageUrl: "https://images.unsplash.com/photo-1612637968894-660373e23b03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTk1MjA0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    type: "Apartamento",
    description: "Apartamento de alto padrão em uma das regiões mais valorizadas da cidade. Vista panorâmica, mobiliado com peças de design, e acesso a área de lazer completa do condomínio.",
    amenities: ["Wi-Fi", "Estacionamento", "Piscina"],
    isFavorite: false
  },
  {
    id: "3",
    title: "Casa Aconchegante",
    location: "Viana",
    price: 2800,
    rating: 4.7,
    reviews: 31,
    imageUrl: "https://images.unsplash.com/photo-1662070027900-7844087ea06d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9tZSUyMGludGVyaW9yfGVufDF8fHx8MTc1OTUwNTMwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    type: "Casa",
    description: "Casa charmosa em bairro boêmio, perfeita para quem busca tranquilidade sem abrir mão da proximidade com bares, restaurantes e vida cultural vibrante da Vila Madalena.",
    amenities: ["Wi-Fi", "Pet-friendly"],
    isFavorite: false
  },
  {
    id: "4",
    title: "Vila Luxuosa",
    location: "Alphaville, Barueri - SP",
    price: 6800,
    rating: 5.0,
    reviews: 12,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYXxlbnwxfHx8fDE3NTk0ODUzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    type: "Vila",
    description: "Vila espetacular em condomínio fechado de alto padrão. Casa com amplos ambientes, jardim privativo, piscina e área gourmet. Segurança 24h e infraestrutura completa.",
    amenities: ["Wi-Fi", "Estacionamento", "Pet-friendly", "Piscina"],
    isFavorite: true
  },
  {
    id: "5",
    title: "Studio Moderno",
    location: "Pinheiros, São Paulo - SP",
    price: 1800,
    rating: 4.5,
    reviews: 42,
    imageUrl: "https://images.unsplash.com/photo-1722604676100-c5e29d41ef50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMHN0dWRpbyUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NTk0NDkwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 1,
    bathrooms: 1,
    area: 35,
    type: "Studio",
    description: "Studio compacto e funcional, ideal para jovens profissionais. Localização estratégica próxima ao metrô, universidades e principais centros comerciais. Mobiliado e equipado.",
    amenities: ["Wi-Fi", "Estacionamento"],
    isFavorite: false
  }
];

// Mock data for owner properties
const mockOwnerProperties = [
  {
    id: "1",
    title: "Casa Moderna no Centro",
    location: "Rua da India, São Paulo",
    price: 32000,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1OTQ5NzY0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    type: "Casa",
    status: "rented",
    views: 245,
    candidates: 8,
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    title: "Apartamento Luxuoso",
    location: "Talatona",
    price: 4500,
    imageUrl: "https://images.unsplash.com/photo-1612637968894-660373e23b03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTk1MjA0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    type: "Apartamento",
    status: "available",
    views: 124,
    candidates: 3,
    createdAt: "2024-02-10"
  }
];

export default function App() {
  // App state management
  // Para desenvolvimento rápido, mude 'splash' para 'app' e isAuthenticated para true
  const [appState, setAppState] = useState('splash'); // splash, landing, auth, app
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const [userMode, setUserMode] = useState('client');
  const [currentView, setCurrentView] = useState('list');
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchValue, setSearchValue] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [properties, setProperties] = useState(mockProperties);
  const [ownerProperties, setOwnerProperties] = useState(mockOwnerProperties);
  const [editingProperty, setEditingProperty] = useState(null);
  const [editingPayment, setEditingPayment] = useState(null);
  const [paymentMethods, setPaymentMethods] = useState([
    {
      id: '1',
      type: 'credit',
      cardNumber: '1234567812345678',
      cardHolder: 'JOÃO SILVA',
      expiryDate: '12/25',
      brand: 'Visa',
      isDefault: true
    },
    {
      id: '2',
      type: 'pix',
      pixKey: 'joao.silva@email.com',
      keyType: 'email',
      isDefault: false
    }
  ]);
  const [filters, setFilters] = useState({
    minPrice: 500,
    maxPrice: 10000,
    bedrooms: "any",
    bathrooms: "any",
    propertyType: "any"
  });

  const handlePropertyClick = (id) => {
    const property = properties.find(p => p.id === id);
    if (property) {
      setSelectedProperty(property);
      setCurrentView('details');
    }
  };

  const handleFavoriteToggle = (id) => {
    setProperties(prevProperties =>
      prevProperties.map(property =>
        property.id === id
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  const handleBackToList = () => {
    if (userMode === 'owner') {
      setCurrentView('owner-dashboard');
    } else {
      setCurrentView('list');
    }
    setSelectedProperty(null);
    setEditingPayment(null);
    setEditingProperty(null);
  };

  const handleModeChange = (mode) => {
    setUserMode(mode);
    setCurrentView(mode === 'owner' ? 'owner-dashboard' : 'list');
    setSelectedProperty(null);
    setEditingProperty(null);
  };

  const handleBottomNavigation = (view) => {
    setCurrentView(view);
    setSelectedProperty(null);
    setEditingProperty(null);
  };

  // Auth flow handlers
  const handleSplashComplete = () => {
    setAppState('landing');
  };

  const handleGetStarted = () => {
    setAppState('auth');
  };

  const handleLogin = (mode) => {
    setIsAuthenticated(true);
    setUserMode(mode);
    setCurrentView(mode === 'owner' ? 'owner-dashboard' : 'list');
    setAppState('app');
  };

  const handleBackToLanding = () => {
    setAppState('landing');
  };

  // Show splash screen first
  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show landing page if not authenticated
  if (appState === 'landing') {
    return (
      <LandingPage 
        onGetStarted={handleGetStarted}
        onLogin={handleGetStarted}
      />
    );
  }

  // Show auth screen
  if (appState === 'auth') {
    return (
      <AuthScreen 
        onLogin={handleLogin}
        onBack={handleBackToLanding}
      />
    );
  }

  // Show main app if authenticated
  if (!isAuthenticated) {
    return <LandingPage onGetStarted={handleGetStarted} onLogin={handleGetStarted} />;
  }

  const handleProfileClick = () => {
    setCurrentView('profile');
  };

  const handleAddPayment = () => {
    setEditingPayment(null);
    setCurrentView('payment');
  };

  const handleEditPayment = (id) => {
    const method = paymentMethods.find(m => m.id === id);
    setEditingPayment(method);
    setCurrentView('payment');
  };

  const handleSavePayment = (paymentData) => {
    if (editingPayment) {
      // Update existing payment method
      setPaymentMethods(prev => 
        prev.map(method => 
          method.id === editingPayment.id ? { ...paymentData, id: editingPayment.id } : method
        )
      );
    } else {
      // Add new payment method
      if (paymentData.isDefault) {
        // Remove default from others
        setPaymentMethods(prev => 
          prev.map(method => ({ ...method, isDefault: false }))
        );
      }
      setPaymentMethods(prev => [...prev, paymentData]);
    }
    setCurrentView('profile');
    setEditingPayment(null);
  };

  const handleDeletePayment = (id) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id));
  };

  const handleSetDefaultPayment = (id) => {
    setPaymentMethods(prev => 
      prev.map(method => ({
        ...method,
        isDefault: method.id === id
      }))
    );
  };

  // Owner property management functions
  const handleAddProperty = () => {
    setEditingProperty(null);
    setCurrentView('add-property');
  };

  const handleEditProperty = (id) => {
    const property = ownerProperties.find(p => p.id === id);
    setEditingProperty(property);
    setCurrentView('add-property');
  };

  const handleSaveProperty = (propertyData) => {
    if (editingProperty) {
      // Update existing property
      setOwnerProperties(prev => 
        prev.map(property => 
          property.id === editingProperty.id ? propertyData : property
        )
      );
    } else {
      // Add new property
      setOwnerProperties(prev => [...prev, propertyData]);
    }
    setCurrentView('owner-dashboard');
    setEditingProperty(null);
  };

  const handleTogglePropertyStatus = (id) => {
    setOwnerProperties(prev => 
      prev.map(property => {
        if (property.id === id) {
          const newStatus = property.status === 'available' ? 'paused' : 'available';
          return { ...property, status: newStatus };
        }
        return property;
      })
    );
  };

  const handleDeleteProperty = (id) => {
    setOwnerProperties(prev => prev.filter(property => property.id !== id));
  };

  const handleViewCandidates = (id) => {
    setCurrentView('candidates');
  };

  // Filter properties based on search and filters
  const filteredProperties = properties.filter(property => {
    // Search filter
    if (searchValue && !property.title.toLowerCase().includes(searchValue.toLowerCase()) && 
        !property.location.toLowerCase().includes(searchValue.toLowerCase())) {
      return false;
    }

    // Price filter
    if (property.price < filters.minPrice || property.price > filters.maxPrice) {
      return false;
    }

    // Bedrooms filter
    if (filters.bedrooms !== "any") {
      const bedrooms = parseInt(filters.bedrooms);
      if (filters.bedrooms === "4" && property.bedrooms < 4) return false;
      if (filters.bedrooms !== "4" && property.bedrooms !== bedrooms) return false;
    }

    // Bathrooms filter
    if (filters.bathrooms !== "any") {
      const bathrooms = parseInt(filters.bathrooms);
      if (filters.bathrooms === "3" && property.bathrooms < 3) return false;
      if (filters.bathrooms !== "3" && property.bathrooms !== bathrooms) return false;
    }

    // Property type filter
    if (filters.propertyType !== "any") {
      const typeMap = {
        "apartment": "Apartamento",
        "house": "Casa",
        "studio": "Studio",
        "villa": "Vila"
      };
      if (property.type !== typeMap[filters.propertyType]) return false;
    }

    return true;
  });

  if (currentView === 'details' && selectedProperty) {
    return (
      <PropertyDetails
        property={selectedProperty}
        onBack={handleBackToList}
        onFavoriteToggle={handleFavoriteToggle}
      />
    );
  }

  if (currentView === 'profile') {
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
            showModeToggle={false}
          />
          
          <UserProfile
            onBack={handleBackToList}
            onPaymentMethodsChange={() => {}}
            paymentMethods={paymentMethods}
            onAddPayment={handleAddPayment}
            onEditPayment={handleEditPayment}
            onDeletePayment={handleDeletePayment}
            onSetDefaultPayment={handleSetDefaultPayment}
          />
        </div>
      </div>
    );
  }

  if (currentView === 'payment') {
    return (
      <AddPaymentMethod
        onBack={() => setCurrentView('profile')}
        onSave={handleSavePayment}
        editingMethod={editingPayment}
      />
    );
  }

  if (currentView === 'owner-dashboard') {
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
          />
          
          <main className="p-4 pb-20 md:pb-4">
            <OwnerDashboard
              ownerProperties={ownerProperties}
              onAddProperty={handleAddProperty}
              onEditProperty={handleEditProperty}
              onTogglePropertyStatus={handleTogglePropertyStatus}
              onDeleteProperty={handleDeleteProperty}
              onViewCandidates={handleViewCandidates}
            />
          </main>
        </div>
      </div>
    );
  }

  if (currentView === 'add-property') {
    return (
      <AddProperty
        onBack={() => setCurrentView(userMode === 'owner' ? 'owner-dashboard' : 'my-properties')}
        onSave={handleSaveProperty}
        editingProperty={editingProperty}
      />
    );
  }

  if (currentView === 'favorites') {
    const favoriteProperties = properties.filter(p => p.isFavorite);
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
            showModeToggle={false}
          />
          
          <FavoritesView
            favoriteProperties={favoriteProperties}
            onPropertyClick={handlePropertyClick}
            onFavoriteToggle={handleFavoriteToggle}
          />
        </div>
      </div>
    );
  }

  if (currentView === 'messages') {
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
            showModeToggle={false}
          />
          
          <MessagesView userMode={userMode} />
        </div>
      </div>
    );
  }

  if (currentView === 'candidates') {
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
            showModeToggle={false}
          />
          
          <CandidatesView ownerProperties={ownerProperties} />
        </div>
      </div>
    );
  }

  if (currentView === 'my-properties') {
    return (
      <div className="min-h-screen bg-background">
        <BottomNavigation
          userMode={userMode}
          currentView={currentView}
          onNavigate={handleBottomNavigation}
        />
        
        <div className="md:ml-64">
          <Header 
            onNotificationsClick={() => console.log('Notifications clicked')}
            userMode={userMode}
            onModeChange={handleModeChange}
            showModeToggle={false}
          />
          
          <MyPropertiesView
            ownerProperties={ownerProperties}
            onAddProperty={handleAddProperty}
            onEditProperty={handleEditProperty}
            onTogglePropertyStatus={handleTogglePropertyStatus}
            onDeleteProperty={handleDeleteProperty}
            onViewCandidates={handleViewCandidates}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <BottomNavigation
        userMode={userMode}
        currentView={currentView}
        onNavigate={handleBottomNavigation}
      />
      
      <div className="md:ml-64">
        <Header 
          onNotificationsClick={() => console.log('Notifications clicked')}
          userMode={userMode}
          onModeChange={handleModeChange}
        />
        
        <SearchBar
          searchValue={searchValue}
          onSearchChange={setSearchValue}
          onFiltersToggle={() => setShowFilters(true)}
        />

        <main className="p-4 pb-20 md:pb-4">
          <div className="mb-4">
            <p className="text-muted-foreground">
              {filteredProperties.length} imóveis encontrados
            </p>
          </div>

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
