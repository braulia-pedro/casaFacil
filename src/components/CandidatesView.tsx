import { Users, Eye, MessageCircle, Phone, CheckCircle, X, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface CandidatesViewProps {
  ownerProperties: any[];
}

export function CandidatesView({ ownerProperties }: CandidatesViewProps) {
  // Mock candidates data
  const candidates = [
    {
      id: "1",
      name: "Ana Silva",
      avatar: "AS",
      email: "ana.silva@email.com",
      phone: "(11) 99999-1234",
      propertyId: "1",
      propertyTitle: "Casa Moderna no Centro",
      status: "pending",
      appliedAt: "2024-01-15",
      message: "Olá! Tenho muito interesse neste imóvel. Posso agendar uma visita para esta semana?",
      rating: 4.8,
      reviews: 12,
      documents: ["RG", "CPF", "Comprovante de Renda"],
      monthlyIncome: 15000
    },
    {
      id: "2",
      name: "Carlos Santos",
      avatar: "CS",
      email: "carlos.santos@email.com",
      phone: "(11) 99999-5678",
      propertyId: "2",
      propertyTitle: "Apartamento Luxuoso",
      status: "approved",
      appliedAt: "2024-01-10",
      message: "Gostaria de fazer uma proposta de aluguel. Estou disponível para conversar quando for conveniente.",
      rating: 5.0,
      reviews: 8,
      documents: ["RG", "CPF", "Comprovante de Renda", "Fiador"],
      monthlyIncome: 8000
    },
    {
      id: "3",
      name: "Marina Costa",
      avatar: "MC",
      email: "marina.costa@email.com",
      phone: "(11) 99999-9012",
      propertyId: "1",
      propertyTitle: "Casa Moderna no Centro",
      status: "rejected",
      appliedAt: "2024-01-08",
      message: "Bom dia! Estou procurando um imóvel para alugar e este chamou minha atenção.",
      rating: 4.5,
      reviews: 15,
      documents: ["RG", "CPF"],
      monthlyIncome: 6000
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">Pendente</Badge>;
      case 'approved':
        return <Badge className="bg-green-100 text-green-800 border-green-200">Aprovado</Badge>;
      case 'rejected':
        return <Badge className="bg-red-100 text-red-800 border-red-200">Rejeitado</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'rejected':
        return <X className="w-4 h-4 text-red-600" />;
      default:
        return <Eye className="w-4 h-4 text-yellow-600" />;
    }
  };

  const pendingCandidates = candidates.filter(c => c.status === 'pending');
  const approvedCandidates = candidates.filter(c => c.status === 'approved');
  const rejectedCandidates = candidates.filter(c => c.status === 'rejected');

  const CandidateCard = ({ candidate }: { candidate: any }) => (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Avatar className="w-12 h-12">
          <AvatarFallback>{candidate.avatar}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="flex items-center gap-2">
                {candidate.name}
                {getStatusIcon(candidate.status)}
              </h4>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span>{candidate.rating}</span>
                <span>•</span>
                <span>{candidate.reviews} avaliações</span>
              </div>
            </div>
            {getStatusBadge(candidate.status)}
          </div>

          <p className="text-sm text-muted-foreground mb-2">
            📍 {candidate.propertyTitle}
          </p>

          <p className="text-sm mb-3 line-clamp-2">
            "{candidate.message}"
          </p>

          {/* Candidate Details */}
          <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
            <div>
              <span className="block">Renda:</span>
              <span>R$ {candidate.monthlyIncome.toLocaleString('pt-BR')}</span>
            </div>
            <div>
              <span className="block">Documentos:</span>
              <span>{candidate.documents.length} anexados</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            {candidate.status === 'pending' && (
              <>
                <Button size="sm" className="gap-1 flex-1">
                  <CheckCircle className="w-4 h-4" />
                  Aprovar
                </Button>
                <Button variant="outline" size="sm" className="gap-1 flex-1">
                  <X className="w-4 h-4" />
                  Rejeitar
                </Button>
              </>
            )}
            <Button variant="outline" size="sm" className="gap-1">
              <MessageCircle className="w-4 h-4" />
              Chat
            </Button>
            <Button variant="outline" size="sm" className="gap-1">
              <Phone className="w-4 h-4" />
              Ligar
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="p-4 border-b border-border bg-background">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <Users className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h2>Candidatos</h2>
            <p className="text-muted-foreground text-sm">
              {candidates.length} interessados nos seus imóveis
            </p>
          </div>
        </div>
      </div>

      {/* Candidates Tabs */}
      <div className="p-4">
        <Tabs defaultValue="pending">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending" className="gap-2">
              Pendentes ({pendingCandidates.length})
            </TabsTrigger>
            <TabsTrigger value="approved" className="gap-2">
              Aprovados ({approvedCandidates.length})
            </TabsTrigger>
            <TabsTrigger value="rejected" className="gap-2">
              Rejeitados ({rejectedCandidates.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-3 mt-4">
            {pendingCandidates.length === 0 ? (
              <Card className="p-8 text-center border-dashed">
                <Users className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h4 className="mb-2">Nenhum candidato pendente</h4>
                <p className="text-muted-foreground">
                  Aguarde interessados se candidatarem aos seus imóveis
                </p>
              </Card>
            ) : (
              pendingCandidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))
            )}
          </TabsContent>

          <TabsContent value="approved" className="space-y-3 mt-4">
            {approvedCandidates.length === 0 ? (
              <Card className="p-8 text-center border-dashed">
                <CheckCircle className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h4 className="mb-2">Nenhum candidato aprovado</h4>
                <p className="text-muted-foreground">
                  Candidatos aprovados aparecerão aqui
                </p>
              </Card>
            ) : (
              approvedCandidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))
            )}
          </TabsContent>

          <TabsContent value="rejected" className="space-y-3 mt-4">
            {rejectedCandidates.length === 0 ? (
              <Card className="p-8 text-center border-dashed">
                <X className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <h4 className="mb-2">Nenhum candidato rejeitado</h4>
                <p className="text-muted-foreground">
                  Candidatos rejeitados aparecerão aqui
                </p>
              </Card>
            ) : (
              rejectedCandidates.map((candidate) => (
                <CandidateCard key={candidate.id} candidate={candidate} />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}