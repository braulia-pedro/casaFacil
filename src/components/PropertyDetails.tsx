import { ArrowLeft, Heart, Share2, MapPin, Star, Bed, Bath, Ruler, Wifi, Car, Dog, Waves } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PropertyDetailsProps {
  property: {
    id: string;
    title: string;
    location: string;
    price: number;
    rating: number;
    reviews: number;
    imageUrl: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    type: string;
    description: string;
    amenities: string[];
    isFavorite?: boolean;
  };
  onBack: () => void;
  onFavoriteToggle: (id: string) => void;
}

export function PropertyDetails({ property, onBack, onFavoriteToggle }: PropertyDetailsProps) {
  const amenityIcons: { [key: string]: any } = {
    'Wi-Fi': Wifi,
    'Estacionamento': Car,
    'Pet-friendly': Dog,
    'Piscina': Waves,
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative">
        <ImageWithFallback
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-80 object-cover"
        />
        
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Button
            variant="outline"
            size="icon"
            onClick={onBack}
            className="bg-white/80 backdrop-blur-sm border-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="bg-white/80 backdrop-blur-sm border-0"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onFavoriteToggle(property.id)}
              className="bg-white/80 backdrop-blur-sm border-0"
            >
              <Heart 
                className={`w-5 h-5 ${property.isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
              />
            </Button>
          </div>
        </div>

        <Badge className="absolute bottom-4 left-4 bg-primary text-primary-foreground">
          {property.type}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Basic Info */}
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <h1 className="text-card-foreground flex-1 pr-4">{property.title}</h1>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span>{property.rating} ({property.reviews})</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="w-5 h-5" />
            <span>{property.location}</span>
          </div>

          <div className="text-2xl text-primary">
            R$ {property.price.toLocaleString('pt-BR')}
            <span className="text-base text-muted-foreground"> / mês</span>
          </div>
        </div>

        <Separator />

        {/* Property Features */}
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Bed className="w-5 h-5" />
            <span>{property.bedrooms} quartos</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Bath className="w-5 h-5" />
            <span>{property.bathrooms} banheiros</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Ruler className="w-5 h-5" />
            <span>{property.area}m²</span>
          </div>
        </div>

        <Separator />

        {/* Description */}
        <div className="space-y-3">
          <h3>Descrição</h3>
          <p className="text-muted-foreground leading-relaxed">{property.description}</p>
        </div>

        <Separator />

        {/* Amenities */}
        <div className="space-y-3">
          <h3>Comodidades</h3>
          <div className="grid grid-cols-2 gap-3">
            {property.amenities.map((amenity, index) => {
              const IconComponent = amenityIcons[amenity] || Wifi;
              return (
                <div key={index} className="flex items-center gap-2 text-muted-foreground">
                  <IconComponent className="w-5 h-5" />
                  <span>{amenity}</span>
                </div>
              );
            })}
          </div>
        </div>

        <Separator />

        {/* Contact Button */}
        <div className="space-y-3 pb-6">
          <Button size="lg" className="w-full">
            Entrar em contato
          </Button>
          <Button variant="outline" size="lg" className="w-full">
            Agendar visita
          </Button>
        </div>
      </div>
    </div>
  );
}