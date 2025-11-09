import { Home, Heart, MessageCircle, User, BarChart3, Building, Users } from "lucide-react";
import { Button } from "./ui/button";

interface BottomNavigationProps {
  userMode: 'client' | 'owner';
  currentView: string;
  onNavigate: (view: string) => void;
}

export function BottomNavigation({ userMode, currentView, onNavigate }: BottomNavigationProps) {
  const clientNavItems = [
    {
      id: 'list',
      icon: Home,
      label: 'Buscar',
      isActive: currentView === 'list'
    },
    {
      id: 'favorites',
      icon: Heart,
      label: 'Favoritos',
      isActive: currentView === 'favorites'
    },
    {
      id: 'messages',
      icon: MessageCircle,
      label: 'Mensagens',
      isActive: currentView === 'messages'
    },
    {
      id: 'profile',
      icon: User,
      label: 'Perfil',
      isActive: currentView === 'profile'
    }
  ];

  const ownerNavItems = [
    {
      id: 'owner-dashboard',
      icon: BarChart3,
      label: 'Dashboard',
      isActive: currentView === 'owner-dashboard'
    },
    {
      id: 'my-properties',
      icon: Building,
      label: 'Imóveis',
      isActive: currentView === 'my-properties'
    },
    {
      id: 'candidates',
      icon: Users,
      label: 'Candidatos',
      isActive: currentView === 'candidates'
    },
    {
      id: 'profile',
      icon: User,
      label: 'Perfil',
      isActive: currentView === 'profile'
    }
  ];

  const navItems = userMode === 'client' ? clientNavItems : ownerNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
      <div className="grid grid-cols-4 max-w-md mx-auto">
        {navItems.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => onNavigate(item.id)}
            className={`h-16 flex-col gap-1 rounded-none ${
              item.isActive 
                ? 'text-primary bg-primary/5' 
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <item.icon className={`w-5 h-5 ${item.isActive ? 'text-primary' : ''}`} />
            <span className="text-xs">{item.label}</span>
          </Button>
        ))}
      </div>
    </nav>
  );
}