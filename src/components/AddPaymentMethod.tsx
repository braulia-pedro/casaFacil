import { useState } from "react";
import { ArrowLeft, CreditCard, Smartphone } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";

interface AddPaymentMethodProps {
  onBack: () => void;
  onSave: (paymentMethod: any) => void;
  editingMethod?: any;
}

export function AddPaymentMethod({ onBack, onSave, editingMethod }: AddPaymentMethodProps) {
  const [paymentType, setPaymentType] = useState(editingMethod?.type || 'credit');
  const [cardData, setCardData] = useState({
    cardNumber: editingMethod?.cardNumber || '',
    cardHolder: editingMethod?.cardHolder || '',
    expiryDate: editingMethod?.expiryDate || '',
    cvv: '',
    brand: editingMethod?.brand || ''
  });
  const [pixData, setPixData] = useState({
    pixKey: editingMethod?.pixKey || '',
    keyType: 'email'
  });
  const [isDefault, setIsDefault] = useState(editingMethod?.isDefault || false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return `${v.substring(0, 2)}/${v.substring(2, 4)}`;
    }
    return v;
  };

  const detectCardBrand = (number: string) => {
    const num = number.replace(/\D/g, '');
    if (num.startsWith('4')) return 'Visa';
    if (num.startsWith('5') || num.startsWith('2')) return 'Mastercard';
    if (num.startsWith('636368') || num.startsWith('438935') || num.startsWith('504175')) return 'Elo';
    return '';
  };

  const handleCardNumberChange = (value: string) => {
    const formatted = formatCardNumber(value);
    const brand = detectCardBrand(formatted);
    setCardData(prev => ({ 
      ...prev, 
      cardNumber: formatted,
      brand 
    }));
  };

  const handleSave = () => {
    const baseData = {
      id: editingMethod?.id || Date.now().toString(),
      isDefault,
      type: paymentType
    };

    if (paymentType === 'pix') {
      onSave({
        ...baseData,
        pixKey: pixData.pixKey,
        keyType: pixData.keyType
      });
    } else {
      onSave({
        ...baseData,
        ...cardData,
        cardNumber: cardData.cardNumber.replace(/\s/g, '')
      });
    }
  };

  const isFormValid = () => {
    if (paymentType === 'pix') {
      return pixData.pixKey.length > 0;
    } else {
      return cardData.cardNumber.replace(/\s/g, '').length >= 13 && 
             cardData.cardHolder.length > 0 && 
             cardData.expiryDate.length === 5 &&
             cardData.cvv.length >= 3;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>{editingMethod ? 'Editar' : 'Adicionar'} Método de Pagamento</h2>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <Tabs value={paymentType} onValueChange={setPaymentType}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="credit" className="gap-2">
              <CreditCard className="w-4 h-4" />
              Cartão
            </TabsTrigger>
            <TabsTrigger value="pix" className="gap-2">
              <Smartphone className="w-4 h-4" />
              PIX
            </TabsTrigger>
          </TabsList>

          <TabsContent value="credit" className="space-y-4">
            <Card className="p-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="cardNumber">Número do Cartão</Label>
                <Input
                  id="cardNumber"
                  placeholder="1234 5678 9012 3456"
                  value={cardData.cardNumber}
                  onChange={(e) => handleCardNumberChange(e.target.value)}
                  maxLength={19}
                />
                {cardData.brand && (
                  <p className="text-xs text-muted-foreground">
                    Cartão {cardData.brand} detectado
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardHolder">Nome do Portador</Label>
                <Input
                  id="cardHolder"
                  placeholder="JOÃO SILVA"
                  value={cardData.cardHolder}
                  onChange={(e) => setCardData(prev => ({ ...prev, cardHolder: e.target.value.toUpperCase() }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Validade</Label>
                  <Input
                    id="expiryDate"
                    placeholder="MM/AA"
                    value={cardData.expiryDate}
                    onChange={(e) => setCardData(prev => ({ ...prev, expiryDate: formatExpiryDate(e.target.value) }))}
                    maxLength={5}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    placeholder="123"
                    value={cardData.cvv}
                    onChange={(e) => setCardData(prev => ({ ...prev, cvv: e.target.value.replace(/\D/g, '') }))}
                    maxLength={4}
                    type="password"
                  />
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="pix" className="space-y-4">
            <Card className="p-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="keyType">Tipo de Chave PIX</Label>
                <Select value={pixData.keyType} onValueChange={(value) => setPixData(prev => ({ ...prev, keyType: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="email">E-mail</SelectItem>
                    <SelectItem value="phone">Telefone</SelectItem>
                    <SelectItem value="cpf">CPF</SelectItem>
                    <SelectItem value="random">Chave Aleatória</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="pixKey">Chave PIX</Label>
                <Input
                  id="pixKey"
                  placeholder={
                    pixData.keyType === 'email' ? 'seu@email.com' :
                    pixData.keyType === 'phone' ? '(11) 99999-9999' :
                    pixData.keyType === 'cpf' ? '000.000.000-00' :
                    'chave-aleatoria-uuid'
                  }
                  value={pixData.pixKey}
                  onChange={(e) => setPixData(prev => ({ ...prev, pixKey: e.target.value }))}
                />
              </div>
            </Card>
          </TabsContent>
        </Tabs>

        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="default">Definir como padrão</Label>
              <p className="text-sm text-muted-foreground">
                Este será seu método de pagamento principal
              </p>
            </div>
            <Switch
              id="default"
              checked={isDefault}
              onCheckedChange={setIsDefault}
            />
          </div>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Cancelar
          </Button>
          <Button 
            onClick={handleSave} 
            className="flex-1"
            disabled={!isFormValid()}
          >
            {editingMethod ? 'Salvar' : 'Adicionar'}
          </Button>
        </div>
      </div>
    </div>
  );
}