import { motion } from "framer-motion";
import { 
  Check, 
  Brain, 
  Trophy, 
  Zap, 
  TrendingUp, 
  Users, 
  RotateCcw,
  ChevronDown,
  ShieldCheck,
  Smartphone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { LeadForm } from "@/components/LeadForm";
import { PhoneMockup } from "@/components/PhoneMockup";
import { CountdownTimer } from "@/components/CountdownTimer";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";

// Animation variants
const fadeIn = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
};

const staggerContainer = {
  whileInView: { transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const scrollToPricing = () => {
    const section = document.getElementById("pricing");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToFeatures = () => {
    const section = document.getElementById("features");
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 overflow-x-hidden font-sans">
      
      {/* 1. URGENCY BAR */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-red-600 to-rose-600 text-white py-2 px-4 shadow-lg">
        <div className="container mx-auto flex justify-center items-center gap-4 text-xs md:text-sm">
          <span className="font-bold uppercase tracking-wider hidden sm:inline">⚠️ Oferta por tempo limitado</span>
          <span className="font-medium">O preço promocional termina em:</span>
          <CountdownTimer />
        </div>
      </div>

      {/* 2. HERO SECTION */}
      <section className="relative pt-28 pb-20 lg:pt-32 lg:pb-32 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-grid-pattern opacity-20 pointer-events-none"></div>
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <Badge className="mb-6 bg-white/10 hover:bg-white/20 text-primary-foreground border-none px-4 py-1.5 text-sm">
                🏆 O Quiz #1 do Brasil
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
                O Quiz Interativo Que Está <span className="text-gradient">Desafiando Mentes</span> 🧠🔥
              </h1>
              <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0">
                +400 Perguntas exclusivas para testar sua inteligência, desafiar seus amigos e se divertir de verdade.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  onClick={scrollToPricing}
                  className="h-14 px-8 text-lg font-bold rounded-full bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 glow-accent transition-all hover:scale-105"
                >
                  QUERO TESTAR AGORA
                </Button>
                <Button 
                  variant="outline" 
                  onClick={scrollToFeatures}
                  className="h-14 px-8 text-lg font-bold rounded-full border-white/10 bg-white/5 hover:bg-white/10 hover:text-white"
                >
                  Saber mais
                </Button>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 text-sm text-slate-400">
                <div className="flex items-center gap-2">
                  <Check className="text-green-500 w-5 h-5" /> Acesso imediato
                </div>
                <div className="flex items-center gap-2">
                  <Check className="text-green-500 w-5 h-5" /> Funciona no celular
                </div>
                <div className="flex items-center gap-2">
                  <Check className="text-green-500 w-5 h-5" /> Atualizações grátis
                </div>
              </div>
            </motion.div>

            <div className="flex justify-center lg:justify-end">
              <PhoneMockup />
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURES / SHOWCASE */}
      <section id="features" className="py-20 bg-slate-900/50 border-y border-white/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O Que Você Vai Encontrar no QuizMaster</h2>
            <p className="text-slate-400">Uma experiência completa desenhada para quem ama conhecimento.</p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <Brain className="w-10 h-10 text-purple-400" />,
                title: "+400 Perguntas",
                description: "Um banco de dados vasto e diversificado. De história a cultura pop."
              },
              {
                icon: <Trophy className="w-10 h-10 text-yellow-400" />,
                title: "Sistema de Ranking",
                description: "Suba de nível e compare sua pontuação com jogadores de todo o país."
              },
              {
                icon: <Zap className="w-10 h-10 text-blue-400" />,
                title: "Modo Desafio",
                description: "Corra contra o tempo. Quanto mais rápido responder, mais pontos ganha."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                variants={fadeIn}
                className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
              >
                <div className="mb-6 bg-slate-900/50 w-20 h-20 rounded-2xl flex items-center justify-center border border-white/5">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. BENEFITS GRID */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que escolher o <span className="text-primary">QuizMaster</span>?</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {[
              { icon: Brain, label: "Raciocínio Rápido" },
              { icon: TrendingUp, label: "Evolução Constante" },
              { icon: Users, label: "Jogue com Amigos" },
              { icon: RotateCcw, label: "Updates Semanais" },
              { icon: Smartphone, label: "100% Mobile" },
              { icon: ShieldCheck, label: "Sem Anúncios" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center justify-center p-6 bg-slate-800/50 rounded-xl border border-white/5 hover:border-primary/50 hover:bg-slate-800 transition-all group"
              >
                <item.icon className="w-8 h-8 md:w-12 md:h-12 text-slate-400 group-hover:text-primary transition-colors mb-4" />
                <span className="font-bold text-sm md:text-lg text-center">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SOCIAL PROOF */}
      <section className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-y border-white/5">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">O que estão dizendo</h2>
          <TestimonialCarousel />
        </div>
      </section>

      {/* 6. PRICING */}
      <section id="pricing" className="py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Escolha Seu Desafio</h2>
            <p className="text-slate-400 text-lg">Comece hoje mesmo a testar seus conhecimentos.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Basic Plan */}
            <div className="bg-slate-900 rounded-3xl p-8 border border-white/10 flex flex-col">
              <h3 className="text-2xl font-bold text-slate-300">Essencial</h3>
              <div className="mt-4 mb-6">
                <span className="text-4xl font-bold">R$ 7,90</span>
                <span className="text-slate-500">/único</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-primary" /> 100 Perguntas Iniciais
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-primary" /> Acesso ao Ranking Básico
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check className="w-5 h-5 text-primary" /> Modo Solo
                </li>
              </ul>
              <Button className="w-full h-12 rounded-xl font-bold bg-white/10 hover:bg-white/20 text-white">
                ESCOLHER ESSENCIAL
              </Button>
            </div>

            {/* Premium Plan */}
            <div className="bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl p-1 relative border border-primary/50 shadow-2xl shadow-primary/20 transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-primary to-purple-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                Mais Escolhido
              </div>
              <div className="bg-slate-900 rounded-[22px] p-8 h-full flex flex-col">
                <h3 className="text-2xl font-bold text-white">Premium Master</h3>
                <div className="mt-4 mb-6">
                  <span className="text-5xl font-bold text-gradient">R$ 14,90</span>
                  <span className="text-slate-500">/único</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  <li className="flex items-center gap-3 font-medium">
                    <div className="bg-primary/20 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                    Acesso a +400 Perguntas
                  </li>
                  <li className="flex items-center gap-3 font-medium">
                    <div className="bg-primary/20 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                    Ranking Global & Amigos
                  </li>
                  <li className="flex items-center gap-3 font-medium">
                    <div className="bg-primary/20 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                    Sem Anúncios
                  </li>
                  <li className="flex items-center gap-3 font-medium">
                    <div className="bg-primary/20 p-1 rounded-full"><Check className="w-4 h-4 text-primary" /></div>
                    Atualizações Prioritárias
                  </li>
                </ul>
                <Button 
                  asChild
                  className="w-full h-14 rounded-xl font-bold bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 text-lg glow-accent animate-pulse"
                >
                  <a href="https://pay.cakto.com.br/jdymv6u_770776" target="_blank" rel="noopener noreferrer">
                    QUERO ACESSO TOTAL
                  </a>
                </Button>
                <p className="text-center text-xs text-slate-500 mt-4">Pagamento único. Acesso vitalício.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GUARANTEE */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8 text-center md:text-left">
          <ShieldCheck className="w-24 h-24 text-white/20 flex-shrink-0" />
          <div>
            <h3 className="text-2xl font-bold mb-2">Garantia Incondicional de 7 Dias</h3>
            <p className="text-primary-foreground/90 max-w-xl">
              Se você não gostar do QuizMaster, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é todo nosso.
            </p>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="py-20 bg-slate-950">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {[
              { q: "Como acesso o quiz após a compra?", a: "Assim que o pagamento for confirmado, você receberá um email com seus dados de acesso imediato à plataforma." },
              { q: "Funciona em iPhone e Android?", a: "Sim! O QuizMaster é uma aplicação web progressiva (PWA) que funciona perfeitamente em qualquer navegador moderno, seja no celular, tablet ou computador." },
              { q: "Preciso pagar mensalidade?", a: "Não. O pagamento é único e você tem acesso vitalício à versão comprada." },
              { q: "Como funciona a garantia?", a: "Basta enviar um email para nosso suporte dentro de 7 dias após a compra e faremos o reembolso integral." }
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-white/10 rounded-xl bg-white/5 px-6">
                <AccordionTrigger className="hover:no-underline hover:text-primary transition-colors text-left font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-slate-400">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* 9. FINAL CTA & LEAD CAPTURE */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-t from-slate-900 to-slate-950">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Está Pronto Para Testar Sua Inteligência?</h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
            Junte-se a milhares de mentes brilhantes. Baixe agora ou entre na nossa lista VIP para novidades.
          </p>

          <div className="max-w-md mx-auto mb-12">
            <Button 
              onClick={scrollToPricing}
              className="w-full h-16 text-xl font-bold rounded-2xl bg-accent hover:bg-accent/90 text-accent-foreground shadow-xl shadow-accent/20 glow-accent mb-8"
            >
              BAIXAR AGORA O QUIZMASTER
            </Button>
            
            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-slate-950 px-2 text-muted-foreground">Ou entre na lista de espera</span>
              </div>
            </div>

            <LeadForm />
          </div>
          
          <p className="text-xs text-slate-600 mt-12">
            © 2026 QuizMaster. Todos os direitos reservados.
          </p>
        </div>
      </section>
    </div>
  );
}
