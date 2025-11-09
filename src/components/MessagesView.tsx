import { MessageCircle, Search, Phone, Video } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";

interface MessagesViewProps {
  userMode: 'client' | 'owner';
}

export function MessagesView({ userMode }: MessagesViewProps) {
  // Mock conversations data
  const conversations = [
    {
      id: "1",
      name: userMode === 'client' ? "Maria Silva (Proprietária)" : "João Santos (Interessado)",
      lastMessage: userMode === 'client' 
        ? "Oi! Gostaria de agendar uma visita para amanhã à tarde" 
        : "Ainda está disponível para visita?",
      timestamp: "10:30",
      unreadCount: 2,
      propertyTitle: userMode === 'client' ? "Casa Moderna no Centro" : "Apartamento Luxuoso",
      avatar: userMode === 'client' ? "MS" : "JS",
      isOnline: true
    },
    {
      id: "2",
      name: userMode === 'client' ? "Carlos Oliveira (Proprietário)" : "Ana Costa (Interessada)",
      lastMessage: userMode === 'client' 
        ? "Perfeito! Te envio o contrato hoje" 
        : "Posso fazer uma proposta?",
      timestamp: "09:15",
      unreadCount: 0,
      propertyTitle: userMode === 'client' ? "Studio Moderno" : "Casa Aconchegante",
      avatar: userMode === 'client' ? "CO" : "AC",
      isOnline: false
    },
    {
      id: "3",
      name: userMode === 'client' ? "Patricia Lima (Proprietária)" : "Roberto Silva (Interessado)",
      lastMessage: userMode === 'client' 
        ? "Documentos aprovados! Quando podemos assinar?" 
        : "Obrigado pelas informações",
      timestamp: "Ontem",
      unreadCount: 1,
      propertyTitle: userMode === 'client' ? "Vila Luxuosa" : "Studio Moderno",
      avatar: userMode === 'client' ? "PL" : "RS",
      isOnline: true
    }
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="p-4 border-b border-border bg-background">
        <h2 className="mb-4">Mensagens</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Buscar conversas..." 
            className="pl-9"
          />
        </div>
      </div>

      {/* Conversations List */}
      <div className="p-4 space-y-3">
        {conversations.length === 0 ? (
          <Card className="p-8 text-center border-dashed">
            <MessageCircle className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h4 className="mb-2">Nenhuma conversa ainda</h4>
            <p className="text-muted-foreground">
              {userMode === 'client' 
                ? "Entre em contato com proprietários para começar uma conversa" 
                : "Aguarde interessados entrarem em contato sobre seus imóveis"
              }
            </p>
          </Card>
        ) : (
          conversations.map((conversation) => (
            <Card key={conversation.id} className="p-4 cursor-pointer hover:bg-accent/50 transition-colors">
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div className="relative">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback>{conversation.avatar}</AvatarFallback>
                  </Avatar>
                  {conversation.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-background rounded-full"></div>
                  )}
                </div>

                {/* Conversation Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="truncate">{conversation.name}</h4>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">
                        {conversation.timestamp}
                      </span>
                      {conversation.unreadCount > 0 && (
                        <Badge className="bg-primary text-primary-foreground px-2 py-1 text-xs min-w-[20px] h-5 flex items-center justify-center">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-1 truncate">
                    {conversation.lastMessage}
                  </p>
                  
                  <p className="text-xs text-muted-foreground truncate">
                    📍 {conversation.propertyTitle}
                  </p>
                </div>

                {/* Quick Actions */}
                <div className="flex flex-col gap-1">
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Phone className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Video className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}