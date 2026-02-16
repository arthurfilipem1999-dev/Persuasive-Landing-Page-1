import { useState } from "react";
import { useCreateLead } from "@/hooks/use-leads";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Mail } from "lucide-react";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

export function LeadForm() {
  const [email, setEmail] = useState("");
  const { mutate, isPending } = useCreateLead();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    const emailSchema = z.string().email();
    const result = emailSchema.safeParse(email);
    
    if (!result.success) {
      toast({
        title: "Erro",
        description: "Por favor, insira um email válido.",
        variant: "destructive",
      });
      return; 
    }

    mutate({ email }, {
      onSuccess: () => {
        setEmail("");
        toast({
          title: "Sucesso!",
          description: "Você foi adicionado à lista de espera.",
        });
      },
      onError: (error) => {
        toast({
          title: "Erro",
          description: "Ocorreu um erro ao entrar na lista. Tente novamente.",
          variant: "destructive",
        });
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md mx-auto">
      <div className="relative flex-1">
        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          type="email"
          placeholder="Seu melhor email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="pl-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus:border-primary/50 focus:ring-primary/50 transition-all rounded-xl"
        />
      </div>
      <Button 
        type="submit" 
        disabled={isPending}
        className="h-12 px-8 bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90 text-white font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-1"
      >
        {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Entrar na Lista"}
      </Button>
    </form>
  );
}
