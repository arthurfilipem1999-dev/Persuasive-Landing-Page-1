import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Ana Silva",
    role: "Estudante",
    content: "Comecei por curiosidade e não consegui parar. As perguntas são desafiadoras na medida certa!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
  },
  {
    name: "Carlos Mendes",
    role: "Engenheiro",
    content: "É viciante no bom sentido. Uso todo dia no ônibus para ir ao trabalho. Aprendi muito!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
  },
  {
    name: "Juliana Costa",
    role: "Advogada",
    content: "O modo desafio é incrível para competir com amigos. Recomendo demais!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
  },
  {
    name: "Pedro Santos",
    role: "Designer",
    content: "Visual lindo e perguntas inteligentes. Finalmente um quiz que não trava e não tem anúncios chatos.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop"
  },
];

export function TestimonialCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 4000 })]);

  return (
    <div className="overflow-hidden" ref={emblaRef}>
      <div className="flex -ml-4">
        {testimonials.map((t, i) => (
          <div className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4" key={i}>
            <Card className="h-full bg-white/5 border-white/10 hover:border-primary/30 transition-all duration-300">
              <CardContent className="p-6 flex flex-col h-full">
                <div className="flex gap-1 mb-4 text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < t.rating ? "fill-current" : "text-gray-600"}`}
                    />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 flex-grow italic">"{t.content}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-white/10">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">{t.name}</h4>
                    <span className="text-xs text-muted-foreground">{t.role}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
