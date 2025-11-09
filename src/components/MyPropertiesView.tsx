import { Plus, Building, Search, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { OwnerPropertyCard } from "./OwnerPropertyCard";
import { Card } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { useState } from "react";

interface MyPropertiesViewProps {
  ownerProperties: any[];
  onAddProperty: () => void;
  onEditProperty: (id: string) => void;
  onTogglePropertyStatus: (id: string) => void;
  onDeleteProperty: (id: string) => void;
  onViewCandidates: (id: string) => void;
}

export function MyPropertiesView({ 
  ownerProperties, 
  onAddProperty, 
  onEditProperty, 
  onTogglePropertyStatus,
  onDeleteProperty,
  onViewCandidates 
}: MyPropertiesViewProps) {
  const [searchValue, setSearchValue] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Filter properties
  const filteredProperties = ownerProperties.filter(property => {
    // Search filter
    if (searchValue && !property.title.toLowerCase().includes(searchValue.toLowerCase()) && 
        !property.location.toLowerCase().includes(searchValue.toLowerCase())) {
      return false;
    }

    // Status filter
    if (statusFilter !== 'all' && property.status !== statusFilter) {
      return false;
    }

    return true;
  });

  // Statistics
  const totalProperties = ownerProperties.length;
  const availableProperties = ownerProperties.filter(p => p.status === 'available').length;
  const rentedProperties = ownerProperties.filter(p => p.status === 'rented').length;
  const pausedProperties = ownerProperties.filter(p => p.status === 'paused').length;

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="p-4 border-b border-border bg-background space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Building className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2>Meus Imóveis</h2>
              <p className="text-muted-foreground text-sm">
                {totalProperties} imóveis cadastrados
              </p>
            </div>
          </div>
          <Button onClick={onAddProperty} className="gap-2">
            <Plus className="w-4 h-4" />
            Adicionar
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-3">
          <Card className="p-3 text-center">
            <div className="text-lg">{totalProperties}</div>
            <p className="text-xs text-muted-foreground">Total</p>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-lg text-green-600">{availableProperties}</div>
            <p className="text-xs text-muted-foreground">Disponível</p>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-lg text-blue-600">{rentedProperties}</div>
            <p className="text-xs text-muted-foreground">Alugado</p>
          </Card>
          <Card className="p-3 text-center">
            <div className="text-lg text-gray-600">{pausedProperties}</div>
            <p className="text-xs text-muted-foreground">Pausado</p>
          </Card>
        </div>

        {/* Search and Filter */}
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar imóveis..." 
              className="pl-9"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos</SelectItem>
              <SelectItem value="available">Disponível</SelectItem>
              <SelectItem value="rented">Alugado</SelectItem>
              <SelectItem value="paused">Pausado</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Properties List */}
      <div className="p-4 space-y-4">
        {filteredProperties.length === 0 ? (
          <Card className="p-8 text-center border-dashed">
            <Building className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h4 className="mb-2">
              {searchValue || statusFilter !== 'all' 
                ? 'Nenhum imóvel encontrado' 
                : 'Nenhum imóvel cadastrado'
              }
            </h4>
            <p className="text-muted-foreground mb-6">
              {searchValue || statusFilter !== 'all'
                ? 'Tente ajustar os filtros de busca'
                : 'Comece adicionando seu primeiro imóvel para aluguel'
              }
            </p>
            {(!searchValue && statusFilter === 'all') && (
              <Button onClick={onAddProperty} className="gap-2">
                <Plus className="w-4 h-4" />
                Adicionar Primeiro Imóvel
              </Button>
            )}
          </Card>
        ) : (
          filteredProperties.map((property) => (
            <OwnerPropertyCard
              key={property.id}
              property={property}
              onEdit={() => onEditProperty(property.id)}
              onToggleStatus={() => onTogglePropertyStatus(property.id)}
              onDelete={() => onDeleteProperty(property.id)}
              onViewCandidates={() => onViewCandidates(property.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}