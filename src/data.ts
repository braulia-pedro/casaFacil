
//data.ts

export const mockProperties = [
  {
    id: "1",
    title: "Casa Moderna no Centro",
    location: "Rua da India, São Paulo",
    price: 32000,
    rating: 4.8,
    reviews: 24,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1OTQ5NzY0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    type: "Casa",
    description: "Casa moderna com acabamento de primeira qualidade, localizada no coração da cidade. Possui cozinha planejada, área de lazer completa e garagem para 2 carros. Próxima a escolas, supermercados e transporte público.",
    amenities: ["Wi-Fi", "Estacionamento", "Pet-friendly", "Piscina"],
    isFavorite: true
  },
  {
    id: "2",
    title: "Apartamento Luxuoso",
    location: "Talatona",
    price: 4500,
    rating: 4.9,
    reviews: 18,
    imageUrl: "https://images.unsplash.com/photo-1612637968894-660373e23b03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTk1MjA0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    type: "Apartamento",
    description: "Apartamento de alto padrão em uma das regiões mais valorizadas da cidade. Vista panorâmica, mobiliado com peças de design, e acesso a área de lazer completa do condomínio.",
    amenities: ["Wi-Fi", "Estacionamento", "Piscina"],
    isFavorite: false
  },
  {
    id: "3",
    title: "Casa Aconchegante",
    location: "Viana",
    price: 2800,
    rating: 4.7,
    reviews: 31,
    imageUrl: "https://images.unsplash.com/photo-1662070027900-7844087ea06d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwaG9tZSUyMGludGVyaW9yfGVufDF8fHx8MTc1OTUwNTMwNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    type: "Casa",
    description: "Casa charmosa em bairro boêmio, perfeita para quem busca tranquilidade sem abrir mão da proximidade com bares, restaurantes e vida cultural vibrante da Vila Madalena.",
    amenities: ["Wi-Fi", "Pet-friendly"],
    isFavorite: false
  },
  {
    id: "4",
    title: "Vila Luxuosa",
    location: "Alphaville, Barueri - SP",
    price: 6800,
    rating: 5.0,
    reviews: 12,
    imageUrl: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYXxlbnwxfHx8fDE3NTk0ODUzNzh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    type: "Vila",
    description: "Vila espetacular em condomínio fechado de alto padrão. Casa com amplos ambientes, jardim privativo, piscina e área gourmet. Segurança 24h e infraestrutura completa.",
    amenities: ["Wi-Fi", "Estacionamento", "Pet-friendly", "Piscina"],
    isFavorite: true
  },
  {
    id: "5",
    title: "Studio Moderno",
    location: "Pinheiros, São Paulo - SP",
    price: 1800,
    rating: 4.5,
    reviews: 42,
    imageUrl: "https://images.unsplash.com/photo-1722604676100-c5e29d41ef50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFsbCUyMHN0dWRpbyUyMGFwYXJ0bWVudHxlbnwxfHx8fDE3NTk0NDkwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 1,
    bathrooms: 1,
    area: 35,
    type: "Studio",
    description: "Studio compacto e funcional, ideal para jovens profissionais. Localização estratégica próxima ao metrô, universidades e principais centros comerciais. Mobiliado e equipado.",
    amenities: ["Wi-Fi", "Estacionamento"],
    isFavorite: false
  }
];


// Mock data for owner properties
export const mockOwnerProperties = [
  {
    id: "1",
    title: "Casa Moderna no Centro",
    location: "Rua da India, São Paulo",
    price: 32000,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGV4dGVyaW9yfGVufDF8fHx8MTc1OTQ5NzY0NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    type: "Casa",
    status: "rented",
    views: 245,
    candidates: 8,
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    title: "Apartamento Luxuoso",
    location: "Talatona",
    price: 4500,
    imageUrl: "https://images.unsplash.com/photo-1612637968894-660373e23b03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcGFydG1lbnQlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTk1MjA0MTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    bedrooms: 2,
    bathrooms: 2,
    area: 85,
    type: "Apartamento",
    status: "available",
    views: 124,
    candidates: 3,
    createdAt: "2024-02-10"
  }
];

//