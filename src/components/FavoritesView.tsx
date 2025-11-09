import { Heart, Home } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { PropertyCard } from "./PropertyCard";

interface FavoritesViewProps {
  favoriteProperties: any[];
  onPropertyClick: (id: string) => void;
  onFavoriteToggle: (id: string) => void;
}

export function FavoritesView({ 
  favoriteProperties, 
  onPropertyClick, 
  onFavoriteToggle 
}: FavoritesViewProps) {
  return (
    <div className="p-4 pb-20 space-y-4">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-red-100 rounded-lg">
          <Heart className="w-6 h-6 text-red-600" />
        </div>
        <div>
          <h2>Meus Favoritos</h2>
          <p className="text-muted-foreground text-sm">
            {favoriteProperties.length} imóveis salvos
          </p>
        </div>
      </div>

      {favoriteProperties.length === 0 ? (
        <Card className="p-8 text-center border-dashed">
          <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
          <h4 className="mb-2">Nenhum favorito ainda</h4>
          <p className="text-muted-foreground mb-6">
            Comece explorando imóveis e salvando os que mais gostar
          </p>
          <Button variant="outline" className="gap-2">
            <Home className="w-4 h-4" />
            Explorar Imóveis
          </Button>
        </Card>
      ) : (
        <div className="grid gap-4">
          {favoriteProperties.map((property) => (
            <PropertyCard
              key={property.id}
              {...property}
              onClick={onPropertyClick}
              onFavoriteToggle={onFavoriteToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}