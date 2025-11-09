import { Home, Search, Heart, Shield, Clock, TrendingUp, Star, ChevronRight, Check } from "lucide-react";
import { Button } from "./ui/Button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

//tipagem das props
interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
}

//Tipagem dos objetos internos
interface Feature {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

interface Testimonial {
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
}

interface Plan {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

//Componente tipado
export function LandingPage({ onGetStarted, onLogin }: LandingPageProps) {
  const features: Feature[] = [
    {
      icon: Search,
      title: "Busca Inteligente",
      description: "Encontre imóveis com filtros avançados e localização em tempo real",
    },
    {
      icon: Shield,
      title: "100% Seguro",
      description: "Proprietários e imóveis verificados para sua tranquilidade",
    },
    {
      icon: Clock,
      title: "Processo Rápido",
      description: "Agende visitas e feche contratos em poucos cliques",
    },
    {
      icon: TrendingUp,
      title: "Melhor Preço",
      description: "Compare preços e encontre as melhores ofertas do mercado",
    },
  ];

  const testimonials: Testimonial[] = [
    {
      name: "Maria Silva",
      role: "Inquilina",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      rating: 5,
      comment: "Encontrei meu apartamento dos sonhos em apenas 2 dias! O processo foi super simples e rápido.",
    },
    {
      name: "João Santos",
      role: "Proprietário",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      rating: 5,
      comment: "Como proprietário, consegui alugar meus 3 imóveis em menos de um mês. Plataforma excelente!",
    },
    {
      name: "Ana Costa",
      role: "Inquilina",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      rating: 5,
      comment: "Adorei a facilidade de comunicação com os proprietários. Tudo muito transparente e seguro.",
    },
  ];

  const plans: Plan[] = [
    {
      name: "Inquilino",
      price: "Grátis",
      description: "Para quem busca um lar",
      features: [
        "Busca ilimitada de imóveis",
        "Filtros avançados",
        "Favoritos ilimitados",
        "Chat com proprietários",
        "Agendamento de visitas",
      ],
    },
    {
      name: "Proprietário",
      price: "R$ 49",
      period: "/mês",
      description: "Para quem aluga imóveis",
      features: [
        "Até 5 imóveis cadastrados",
        "Dashboard completo",
        "Gerenciamento de candidatos",
        "Análises e estatísticas",
        "Suporte prioritário",
      ],
      highlighted: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Home className="w-6 h-6 text-primary" />
            <span className="text-xl">CasaFácil</span>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onLogin}>
              Entrar
            </Button>
            <Button onClick={onGetStarted}>
              Começar Agora
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm">
                🎉 Mais de 10.000 imóveis disponíveis
              </div>
              
              <h1 className="text-4xl md:text-6xl">
                Encontre seu <span className="text-primary">lar perfeito</span> em minutos
              </h1>
              
              <p className="text-muted-foreground text-lg">
                A forma mais fácil e segura de alugar ou anunciar imóveis. 
                Conectamos inquilinos e proprietários de forma simples e transparente.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" onClick={onGetStarted} className="gap-2">
                  Começar Agora
                  <ChevronRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={onLogin}>
                  Ver Imóveis
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">4.9/5 de 2.500+ avaliações</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-3xl blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
                alt="Casa moderna"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Por que escolher o CasaFácil?</h2>
            <p className="text-muted-foreground text-lg">
              Recursos pensados para facilitar sua experiência
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-background rounded-2xl p-6 space-y-4 hover:shadow-lg transition-shadow border border-border"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl text-primary mb-2">10K+</div>
              <div className="text-muted-foreground">Imóveis Disponíveis</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-primary mb-2">5K+</div>
              <div className="text-muted-foreground">Proprietários</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-primary mb-2">15K+</div>
              <div className="text-muted-foreground">Inquilinos Felizes</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Satisfação</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-muted/30 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">O que nossos usuários dizem</h2>
            <p className="text-muted-foreground text-lg">
              Histórias reais de pessoas que encontraram seu lar
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-background rounded-2xl p-6 space-y-4 border border-border"
              >
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-muted-foreground">"{testimonial.comment}"</p>
                
                <div className="flex items-center gap-3 pt-2">
                  <ImageWithFallback
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div>{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl mb-4">Planos para todos</h2>
            <p className="text-muted-foreground text-lg">
              Escolha o plano ideal para suas necessidades
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`rounded-2xl p-8 space-y-6 border-2 ${
                  plan.highlighted 
                    ? 'border-primary bg-primary/5 relative' 
                    : 'border-border bg-background'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm">
                    Mais Popular
                  </div>
                )}
                
                <div>
                  <h3 className="text-2xl mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground">{plan.description}</p>
                </div>

                <div className="flex items-end gap-1">
                  <span className="text-4xl">{plan.price}</span>
                  {plan.period && <span className="text-muted-foreground mb-1">{plan.period}</span>}
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  className="w-full" 
                  variant={plan.highlighted ? "default" : "outline"}
                  onClick={onGetStarted}
                >
                  Começar Agora
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl">
            Pronto para encontrar seu próximo lar?
          </h2>
          <p className="text-lg opacity-90">
            Junte-se a milhares de pessoas que já encontraram o lugar perfeito
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" onClick={onGetStarted}>
              Criar Conta Grátis
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              onClick={onLogin}
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              Já tenho conta
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-muted/30 border-t border-border">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Home className="w-6 h-6 text-primary" />
                <span className="text-xl">CasaFácil</span>
              </div>
              <p className="text-muted-foreground text-sm">
                Conectando pessoas aos seus lares dos sonhos desde 2024.
              </p>
            </div>

            <div>
              <h4 className="mb-4">Produto</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Buscar Imóveis</a></li>
                <li><a href="#" className="hover:text-foreground">Anunciar</a></li>
                <li><a href="#" className="hover:text-foreground">Preços</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-foreground">Blog</a></li>
                <li><a href="#" className="hover:text-foreground">Carreiras</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-foreground">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-foreground">Privacidade</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <p>&copy; 2024 CasaFácil. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
