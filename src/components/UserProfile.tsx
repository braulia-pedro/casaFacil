import { ArrowLeft, User, Heart, Bell, Settings, CreditCard, LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { PaymentMethods } from "./PaymentMethods";

interface UserProfileProps {
  onBack: () => void;
  onPaymentMethodsChange: () => void;
  paymentMethods: any[];
  onAddPayment: () => void;
  onEditPayment: (id: string) => void;
  onDeletePayment: (id: string) => void;
  onSetDefaultPayment: (id: string) => void;
}

export function UserProfile({ 
  onBack, 
  onPaymentMethodsChange,
  paymentMethods,
  onAddPayment,
  onEditPayment,
  onDeletePayment,
  onSetDefaultPayment
}: UserProfileProps) {
  const userData = {
    name: "João Silva",
    email: "joao.silva@email.com",
    phone: "(11) 99999-9999",
    favoriteProperties: 3,
    activeRentals: 1
  };

  const menuItems = [
    {
      icon: Heart,
      label: "Propriedades Favoritas",
      value: userData.favoriteProperties,
      onClick: () => console.log('Favoritos')
    },
    {
      icon: Bell,
      label: "Notificações",
      onClick: () => console.log('Notificações')
    },
    {
      icon: Settings,
      label: "Configurações",
      onClick: () => console.log('Configurações')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Meu Perfil</h2>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* User Info */}
        <Card className="p-6">
          <div className="flex items-center gap-4">
            <Avatar className="w-16 h-16">
              <AvatarFallback className="text-xl">
                <User className="w-8 h-8" />
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h3>{userData.name}</h3>
              <p className="text-muted-foreground">{userData.email}</p>
              <p className="text-muted-foreground text-sm">{userData.phone}</p>
            </div>
            <Button variant="outline" size="sm">
              Editar
            </Button>
          </div>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 text-center">
            <div className="text-2xl text-primary">{userData.favoriteProperties}</div>
            <p className="text-sm text-muted-foreground">Favoritos</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl text-primary">{userData.activeRentals}</div>
            <p className="text-sm text-muted-foreground">Aluguel Ativo</p>
          </Card>
        </div>

        {/* Payment Methods */}
        <PaymentMethods
          paymentMethods={paymentMethods}
          onAddPayment={onAddPayment}
          onEditPayment={onEditPayment}
          onDeletePayment={onDeletePayment}
          onSetDefault={onSetDefaultPayment}
        />

        <Separator />

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item, index) => (
            <Card key={index} className="p-4 cursor-pointer hover:bg-accent/50 transition-colors" onClick={item.onClick}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-muted-foreground" />
                  <span>{item.label}</span>
                </div>
                {item.value !== undefined && (
                  <div className="text-muted-foreground">{item.value}</div>
                )}
              </div>
            </Card>
          ))}
        </div>

        <Separator />

        {/* Logout */}
        <Button variant="ghost" className="w-full justify-start gap-3 text-destructive hover:text-destructive">
          <LogOut className="w-5 h-5" />
          Sair da conta
        </Button>
      </div>
    </div>
  );
}