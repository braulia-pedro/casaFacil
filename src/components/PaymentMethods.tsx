import { Plus, CreditCard, Trash2, Edit } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface PaymentMethod {
  id: string;
  type: 'credit' | 'debit' | 'pix';
  cardNumber?: string;
  cardHolder?: string;
  expiryDate?: string;
  isDefault: boolean;
  brand?: string;
  pixKey?: string;
}

interface PaymentMethodsProps {
  paymentMethods: PaymentMethod[];
  onAddPayment: () => void;
  onEditPayment: (id: string) => void;
  onDeletePayment: (id: string) => void;
  onSetDefault: (id: string) => void;
}

export function PaymentMethods({ 
  paymentMethods, 
  onAddPayment, 
  onEditPayment, 
  onDeletePayment,
  onSetDefault 
}: PaymentMethodsProps) {
  const getCardBrandIcon = (brand: string) => {
    switch (brand?.toLowerCase()) {
      case 'visa':
        return '💳';
      case 'mastercard':
        return '💳';
      case 'elo':
        return '💳';
      default:
        return '💳';
    }
  };

  const formatCardNumber = (number: string) => {
    return `**** **** **** ${number.slice(-4)}`;
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3>Métodos de Pagamento</h3>
        <Button onClick={onAddPayment} size="sm" className="gap-2">
          <Plus className="w-4 h-4" />
          Adicionar
        </Button>
      </div>

      {paymentMethods.length === 0 ? (
        <Card className="p-6 text-center border-dashed">
          <CreditCard className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h4 className="mb-2">Nenhum método de pagamento</h4>
          <p className="text-muted-foreground mb-4">
            Adicione um cartão ou PIX para facilitar seus pagamentos
          </p>
          <Button onClick={onAddPayment} variant="outline">
            Adicionar método de pagamento
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <Card key={method.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {method.type === 'pix' ? (
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <span className="text-primary">PIX</span>
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                  )}
                  
                  <div className="flex-1">
                    {method.type === 'pix' ? (
                      <div>
                        <p className="text-sm">PIX</p>
                        <p className="text-muted-foreground text-sm">
                          {method.pixKey}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-sm">
                            {formatCardNumber(method.cardNumber!)}
                          </p>
                          {method.brand && (
                            <span className="text-xs">
                              {getCardBrandIcon(method.brand)} {method.brand.toUpperCase()}
                            </span>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm">
                          {method.cardHolder} • {method.expiryDate}
                        </p>
                      </div>
                    )}
                    
                    {method.isDefault && (
                      <Badge variant="secondary" className="mt-1 text-xs">
                        Padrão
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!method.isDefault && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onSetDefault(method.id)}
                      className="text-xs"
                    >
                      Definir como padrão
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEditPayment(method.id)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDeletePayment(method.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}