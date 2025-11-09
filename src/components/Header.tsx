import { Bell } from "lucide-react";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

interface HeaderProps {
  onNotificationsClick?: () => void;
  userMode: 'client' | 'owner';
  onModeChange: (mode: 'client' | 'owner') => void;
  showModeToggle?: boolean;
}

export function Header({ onNotificationsClick, userMode, onModeChange, showModeToggle = true }: HeaderProps) {
  return (
    <header className="bg-background border-b border-border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-primary">CasaFácil</h1>
          <p className="text-sm text-muted-foreground">
            {userMode === 'client' ? 'Encontre sua casa ideal' : 'Gerencie seus imóveis'}
          </p>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={onNotificationsClick}
          className="relative"
        >
          <Bell className="w-5 h-5" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
        </Button>
      </div>

      {/* Mode Toggle */}
      {showModeToggle && (
        <Tabs value={userMode} onValueChange={onModeChange}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="client" className="gap-2">
              Cliente
            </TabsTrigger>
            <TabsTrigger value="owner" className="gap-2">
              Proprietário
            </TabsTrigger>
          </TabsList>
        </Tabs>
      )}
    </header>
  );
}