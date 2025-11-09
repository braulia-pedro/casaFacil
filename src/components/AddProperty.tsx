import { useState } from "react";
import { ArrowLeft, Upload, X, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";

interface AddPropertyProps {
  onBack: () => void;
  onSave: (propertyData: any) => void;
  editingProperty?: any;
}

export function AddProperty({ onBack, onSave, editingProperty }: AddPropertyProps) {
  const [formData, setFormData] = useState({
    title: editingProperty?.title || '',
    description: editingProperty?.description || '',
    price: editingProperty?.price || '',
    location: editingProperty?.location || '',
    bedrooms: editingProperty?.bedrooms || '',
    bathrooms: editingProperty?.bathrooms || '',
    area: editingProperty?.area || '',
    type: editingProperty?.type || '',
    amenities: editingProperty?.amenities || [],
    images: editingProperty?.images || []
  });

  const [imageUrl, setImageUrl] = useState('');

  const availableAmenities = [
    'Wi-Fi',
    'Estacionamento',
    'Pet-friendly',
    'Piscina',
    'Academia',
    'Portaria 24h',
    'Área de lazer',
    'Churrasqueira',
    'Playground',
    'Elevador',
    'Ar condicionado',
    'Mobiliado',
    'Aquecimento central',
    'Varanda',
    'Jardim'
  ];

  const propertyTypes = [
    { value: 'Casa', label: 'Casa' },
    { value: 'Apartamento', label: 'Apartamento' },
    { value: 'Studio', label: 'Studio' },
    { value: 'Vila', label: 'Vila' },
    { value: 'Kitnet', label: 'Kitnet' },
    { value: 'Sobrado', label: 'Sobrado' },
    { value: 'Cobertura', label: 'Cobertura' },
    { value: 'Quarto', label: 'Quarto' }
  ];

  const updateFormData = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleAmenityToggle = (amenity: string) => {
    const currentAmenities = formData.amenities;
    if (currentAmenities.includes(amenity)) {
      updateFormData('amenities', currentAmenities.filter(a => a !== amenity));
    } else {
      updateFormData('amenities', [...currentAmenities, amenity]);
    }
  };

  const addImageUrl = () => {
    if (imageUrl.trim()) {
      updateFormData('images', [...formData.images, imageUrl.trim()]);
      setImageUrl('');
    }
  };

  const removeImage = (index: number) => {
    updateFormData('images', formData.images.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    const propertyData = {
      ...formData,
      id: editingProperty?.id || Date.now().toString(),
      price: parseInt(formData.price),
      bedrooms: parseInt(formData.bedrooms),
      bathrooms: parseInt(formData.bathrooms),
      area: parseInt(formData.area),
      imageUrl: formData.images[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9',
      status: editingProperty?.status || 'available',
      views: editingProperty?.views || 0,
      candidates: editingProperty?.candidates || 0,
      createdAt: editingProperty?.createdAt || new Date().toISOString(),
      rating: editingProperty?.rating || 0,
      reviews: editingProperty?.reviews || 0
    };
    
    onSave(propertyData);
  };

  const isFormValid = () => {
    return formData.title && 
           formData.description && 
           formData.price && 
           formData.location && 
           formData.bedrooms && 
           formData.bathrooms && 
           formData.area && 
           formData.type;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>{editingProperty ? 'Editar' : 'Adicionar'} Imóvel</h2>
        </div>
      </div>

      <div className="p-4 space-y-6 max-w-2xl mx-auto">
        {/* Basic Information */}
        <Card className="p-4 space-y-4">
          <h3>Informações Básicas</h3>
          
          <div className="space-y-2">
            <Label htmlFor="title">Título do Anúncio *</Label>
            <Input
              id="title"
              placeholder="Ex: Casa moderna no centro da cidade"
              value={formData.title}
              onChange={(e) => updateFormData('title', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição *</Label>
            <Textarea
              id="description"
              placeholder="Descreva o imóvel, suas características e localização..."
              value={formData.description}
              onChange={(e) => updateFormData('description', e.target.value)}
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Endereço/Localização *</Label>
            <Input
              id="location"
              placeholder="Rua, bairro, cidade"
              value={formData.location}
              onChange={(e) => updateFormData('location', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Tipo de Imóvel *</Label>
            <Select value={formData.type} onValueChange={(value) => updateFormData('type', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione o tipo" />
              </SelectTrigger>
              <SelectContent>
                {propertyTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </Card>

        {/* Property Details */}
        <Card className="p-4 space-y-4">
          <h3>Detalhes do Imóvel</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bedrooms">Quartos *</Label>
              <Input
                id="bedrooms"
                type="number"
                min="0"
                placeholder="Número de quartos"
                value={formData.bedrooms}
                onChange={(e) => updateFormData('bedrooms', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bathrooms">Banheiros *</Label>
              <Input
                id="bathrooms"
                type="number"
                min="1"
                placeholder="Número de banheiros"
                value={formData.bathrooms}
                onChange={(e) => updateFormData('bathrooms', e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="area">Área (m²) *</Label>
              <Input
                id="area"
                type="number"
                min="1"
                placeholder="Área em metros quadrados"
                value={formData.area}
                onChange={(e) => updateFormData('area', e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Preço do Aluguel (R$) *</Label>
              <Input
                id="price"
                type="number"
                min="1"
                placeholder="Valor mensal do aluguel"
                value={formData.price}
                onChange={(e) => updateFormData('price', e.target.value)}
              />
            </div>
          </div>
        </Card>

        {/* Images */}
        <Card className="p-4 space-y-4">
          <h3>Fotos do Imóvel</h3>
          
          <div className="flex gap-2">
            <Input
              placeholder="Cole o URL da imagem"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="flex-1"
            />
            <Button onClick={addImageUrl} disabled={!imageUrl.trim()}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>

          {formData.images.length > 0 && (
            <div className="grid grid-cols-2 gap-3">
              {formData.images.map((image, index) => (
                <div key={index} className="relative group">
                  <img 
                    src={image} 
                    alt={`Imagem ${index + 1}`}
                    className="w-full h-24 object-cover rounded border"
                  />
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute top-1 right-1 w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => removeImage(index)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Amenities */}
        <Card className="p-4 space-y-4">
          <h3>Comodidades</h3>
          
          <div className="grid grid-cols-2 gap-3">
            {availableAmenities.map((amenity) => (
              <div key={amenity} className="flex items-center space-x-2">
                <Checkbox
                  id={amenity}
                  checked={formData.amenities.includes(amenity)}
                  onCheckedChange={() => handleAmenityToggle(amenity)}
                />
                <Label htmlFor={amenity} className="text-sm">
                  {amenity}
                </Label>
              </div>
            ))}
          </div>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 pb-6">
          <Button variant="outline" onClick={onBack} className="flex-1">
            Cancelar
          </Button>
          <Button 
            onClick={handleSave} 
            className="flex-1"
            disabled={!isFormValid()}
          >
            {editingProperty ? 'Salvar Alterações' : 'Publicar Imóvel'}
          </Button>
        </div>
      </div>
    </div>
  );
}