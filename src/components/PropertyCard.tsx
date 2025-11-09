import { Heart, MapPin, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PropertyCardProps {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  imageUrl: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
  onClick?: (id: string) => void;
}

export function PropertyCard({ 
  id, 
  title, 
  location, 
  price, 
  rating, 
  reviews, 
  imageUrl, 
  bedrooms, 
  bathrooms, 
  type,
  isFavorite = false,
  onFavoriteToggle,
  onClick 
}: PropertyCardProps) {
  return (
    <Card 
      className="overflow-hidden bg-card border-border cursor-pointer transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
      onClick={() => onClick?.(id)}
    >
      <div className="relative">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-48 object-cover"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle?.(id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white transition-colors"
        >
          <Heart 
            className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
          />
        </button>
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
          {type}
        </Badge>
      </div>
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <h3 className="text-card-foreground line-clamp-2">{title}</h3>
          <div className="flex items-center gap-1 shrink-0 ml-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm text-muted-foreground">
              {rating} ({reviews})
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span className="text-sm">{location}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{bedrooms} quartos</span>
            <span>{bathrooms} banheiros</span>
          </div>
          <div className="text-right">
            <p className="text-primary">
              R$ {price.toLocaleString('pt-BR')}
            </p>
            <p className="text-xs text-muted-foreground">por mês</p>
          </div>
        </div>
      </div>
    </Card>
  );
}