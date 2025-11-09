import { X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetClose } from "./ui/sheet";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Slider } from "./ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Separator } from "./ui/separator";

interface FilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
  filters: {
    minPrice: number;
    maxPrice: number;
    bedrooms: string;
    bathrooms: string;
    propertyType: string;
  };
  onFiltersChange: (filters: any) => void;
}

export function FilterSheet({ isOpen, onClose, filters, onFiltersChange }: FilterSheetProps) {
  const updateFilter = (key: string, value: any) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    onFiltersChange({
      minPrice: 500,
      maxPrice: 10000,
      bedrooms: "any",
      bathrooms: "any",
      propertyType: "any"
    });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="h-[80vh] bg-background">
        <SheetHeader className="flex flex-row items-center justify-between">
          <SheetTitle>Filtros</SheetTitle>
          <SheetClose asChild>
            <Button variant="ghost" size="icon">
              <X className="w-5 h-5" />
            </Button>
          </SheetClose>
        </SheetHeader>
        
        <div className="flex flex-col gap-6 mt-6 pb-6">
          {/* Faixa de preço */}
          <div className="space-y-4">
            <Label>Faixa de preço</Label>
            <div className="space-y-3">
              <Slider
                value={[filters.minPrice, filters.maxPrice]}
                onValueChange={([min, max]) => {
                  updateFilter('minPrice', min);
                  updateFilter('maxPrice', max);
                }}
                max={15000}
                min={500}
                step={100}
                className="w-full"
              />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>R$ {filters.minPrice.toLocaleString('pt-BR')}</span>
                <span>R$ {filters.maxPrice.toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Quartos */}
          <div className="space-y-3">
            <Label>Quartos</Label>
            <Select value={filters.bedrooms} onValueChange={(value) => updateFilter('bedrooms', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Qualquer quantidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Qualquer quantidade</SelectItem>
                <SelectItem value="1">1 quarto</SelectItem>
                <SelectItem value="2">2 quartos</SelectItem>
                <SelectItem value="3">3 quartos</SelectItem>
                <SelectItem value="4">4+ quartos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Banheiros */}
          <div className="space-y-3">
            <Label>Banheiros</Label>
            <Select value={filters.bathrooms} onValueChange={(value) => updateFilter('bathrooms', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Qualquer quantidade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Qualquer quantidade</SelectItem>
                <SelectItem value="1">1 banheiro</SelectItem>
                <SelectItem value="2">2 banheiros</SelectItem>
                <SelectItem value="3">3+ banheiros</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Tipo de imóvel */}
          <div className="space-y-3">
            <Label>Tipo de imóvel</Label>
            <Select value={filters.propertyType} onValueChange={(value) => updateFilter('propertyType', value)}>
              <SelectTrigger>
                <SelectValue placeholder="Todos os tipos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Todos os tipos</SelectItem>
                <SelectItem value="apartment">Apartamento</SelectItem>
                <SelectItem value="house">Casa</SelectItem>
                <SelectItem value="studio">Studio</SelectItem>
                <SelectItem value="villa">Vila</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="flex gap-3 mt-auto pt-4 border-t">
          <Button variant="outline" onClick={clearFilters} className="flex-1">
            Limpar filtros
          </Button>
          <Button onClick={onClose} className="flex-1">
            Aplicar filtros
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}