import { Plus, Eye, Users, DollarSign, Home } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { OwnerPropertyCard } from "./OwnerPropertyCard";

interface OwnerDashboardProps {
  ownerProperties: any[];
  onAddProperty: () => void;
  onEditProperty: (id: string) => void;
  onTogglePropertyStatus: (id: string) => void;
  onDeleteProperty: (id: string) => void;
  onViewCandidates: (id: string) => void;
}

export function OwnerDashboard({ 
  ownerProperties, 
  onAddProperty, 
  onEditProperty, 
  onTogglePropertyStatus,
  onDeleteProperty,
  onViewCandidates 
}: OwnerDashboardProps) {
  // Calculate statistics
  const totalProperties = ownerProperties.length;
  const rentedProperties = ownerProperties.filter(p => p.status === 'rented').length;
  const availableProperties = ownerProperties.filter(p => p.status === 'available').length;
  const monthlyRevenue = ownerProperties
    .filter(p => p.status === 'rented')
    .reduce((sum, p) => sum + p.price, 0);

  const stats = [
    {
      icon: Home,
      label: "Total de Imóveis",
      value: totalProperties,
      color: "text-blue-600"
    },
    {
      icon: Eye,
      label: "Disponíveis",
      value: availableProperties,
      color: "text-green-600"
    },
    {
      icon: Users,
      label: "Alugados",
      value: rentedProperties,
      color: "text-orange-600"
    },
    {
      icon: DollarSign,
      label: "Receita Mensal",
      value: `R$ ${monthlyRevenue.toLocaleString('pt-BR')}`,
      color: "text-green-600"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2>Dashboard do Proprietário</h2>
          <p className="text-muted-foreground">Gerencie seus imóveis e acompanhe o desempenho</p>
        </div>
        <Button onClick={onAddProperty} className="gap-2">
          <Plus className="w-4 h-4" />
          Adicionar Imóvel
        </Button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="p-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg bg-accent ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Properties Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3>Meus Imóveis</h3>
          {ownerProperties.length > 0 && (
            <p className="text-muted-foreground text-sm">
              {ownerProperties.length} imóveis cadastrados
            </p>
          )}
        </div>

        {ownerProperties.length === 0 ? (
          <Card className="p-8 text-center border-dashed">
            <Home className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h4 className="mb-2">Nenhum imóvel cadastrado</h4>
            <p className="text-muted-foreground mb-6">
              Comece adicionando seu primeiro imóvel para aluguel
            </p>
            <Button onClick={onAddProperty} className="gap-2">
              <Plus className="w-4 h-4" />
              Adicionar Primeiro Imóvel
            </Button>
          </Card>
        ) : (
          <div className="grid gap-4">
            {ownerProperties.map((property) => (
              <OwnerPropertyCard
                key={property.id}
                property={property}
                onEdit={() => onEditProperty(property.id)}
                onToggleStatus={() => onTogglePropertyStatus(property.id)}
                onDelete={() => onDeleteProperty(property.id)}
                onViewCandidates={() => onViewCandidates(property.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}