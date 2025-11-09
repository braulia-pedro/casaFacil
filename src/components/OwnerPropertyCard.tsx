import { Edit, Trash2, Eye, EyeOff, Users, MapPin, Bed, Bath, Ruler } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface OwnerPropertyCardProps {
  property: {
    id: string;
    title: string;
    location: string;
    price: number;
    imageUrl: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    type: string;
    status: 'available' | 'rented' | 'paused';
    views: number;
    candidates: number;
    createdAt: string;
  };
  onEdit: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
  onViewCandidates: () => void;
}

export function OwnerPropertyCard({ 
  property, 
  onEdit, 
  onToggleStatus, 
  onDelete, 
  onViewCandidates 
}: OwnerPropertyCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Disponível</Badge>;
      case 'rented':
        return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Alugado</Badge>;
      case 'paused':
        return <Badge className="bg-gray-100 text-gray-800 border-gray-200">Pausado</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getToggleIcon = (status: string) => {
    return status === 'paused' ? Eye : EyeOff;
  };

  const getToggleText = (status: string) => {
    return status === 'paused' ? 'Ativar' : 'Pausar';
  };

  return (
    <Card className="overflow-hidden">
      <div className="md:flex">
        {/* Image */}
        <div className="relative md:w-64 h-48 md:h-auto">
          <ImageWithFallback
            src={property.imageUrl}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            {getStatusBadge(property.status)}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-4">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="mb-1">{property.title}</h4>
                <div className="flex items-center gap-1 text-muted-foreground mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{property.location}</span>
                </div>
                <div className="text-xl text-primary">
                  R$ {property.price.toLocaleString('pt-BR')}
                  <span className="text-sm text-muted-foreground"> / mês</span>
                </div>
              </div>
            </div>

            {/* Property Details */}
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Bed className="w-4 h-4" />
                <span>{property.bedrooms} quartos</span>
              </div>
              <div className="flex items-center gap-1">
                <Bath className="w-4 h-4" />
                <span>{property.bathrooms} banheiros</span>
              </div>
              <div className="flex items-center gap-1">
                <Ruler className="w-4 h-4" />
                <span>{property.area}m²</span>
              </div>
              <Badge variant="outline">{property.type}</Badge>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-1">
                <Eye className="w-4 h-4" />
                <span>{property.views} visualizações</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{property.candidates} candidatos</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 mt-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={onEdit}
                className="gap-1"
              >
                <Edit className="w-4 h-4" />
                Editar
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleStatus}
                className="gap-1"
                disabled={property.status === 'rented'}
              >
                {React.createElement(getToggleIcon(property.status), { className: "w-4 h-4" })}
                {getToggleText(property.status)}
              </Button>
              
              {property.candidates > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onViewCandidates}
                  className="gap-1"
                >
                  <Users className="w-4 h-4" />
                  Ver Candidatos ({property.candidates})
                </Button>
              )}
              
              <Button
                variant="outline"
                size="sm"
                onClick={onDelete}
                className="gap-1 text-destructive hover:text-destructive"
                disabled={property.status === 'rented'}
              >
                <Trash2 className="w-4 h-4" />
                Excluir
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

// Add React import for createElement
import React from "react";