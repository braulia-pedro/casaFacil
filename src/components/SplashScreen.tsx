import { useEffect } from "react";
import { Home } from "lucide-react";

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary via-primary to-blue-700 flex items-center justify-center z-50">
      <div className="text-center space-y-6 animate-fade-in">
        {/* Logo animado */}
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="relative bg-white rounded-3xl p-8 shadow-2xl transform hover:scale-105 transition-transform">
            <Home className="w-20 h-20 text-primary" />
          </div>
        </div>

        {/* Nome do app */}
        <div className="space-y-2">
          <h1 className="text-white text-4xl">CasaFácil</h1>
          <p className="text-white/90 text-lg">Encontre seu lar perfeito</p>
        </div>

        {/* Loading indicator */}
        <div className="flex justify-center gap-2">
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
          <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
        </div>
      </div>
    </div>
  );
}