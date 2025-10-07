import { MapPin, Phone, Mail, Clock, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Telefone",
      value: "(69) 99605-7070",
      link: "https://wa.me/5569996057070"
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "eletrotec0025@gmail.com",
      link: "mailto:eletrotec0025@gmail.com"
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Endereço",
      value: "Av. Carlos Gomes, 1625 - Porto Velho, RO",
      link: null
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: "Horário",
      value: "Seg a Sex: 07h às 18h (Pausa: 11h às 13h)",
      link: null
    }
  ];

  return (
    <section id="contato" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Entre em contato
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Estamos prontos para atender suas necessidades elétricas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="space-y-8 animate-slide-up">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-6">
                  Fale conosco
                </h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Entre em contato para solicitar um orçamento sem compromisso ou tirar suas dúvidas. 
                  Nossa equipe está pronta para ajudar você.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border hover:shadow-sm transition-shadow"
                  >
                    <div className="p-2 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      {info.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-foreground">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <h4 className="text-lg font-semibold text-foreground mb-4">
                  Redes sociais
                </h4>
                <a
                  href="https://www.instagram.com/eletrotec_pb?igsh=MWFsc2gwYzR6d3ZiNA=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                  @eletrotec_pb
                </a>
              </div>
            </div>

            <div className="bg-card p-8 rounded-2xl shadow-lg border border-border animate-slide-up">
              <h3 className="text-2xl font-semibold text-card-foreground mb-4">
                Solicite um orçamento
              </h3>
              <p className="text-muted-foreground mb-6">
                Clique no botão abaixo e entre em contato direto pelo WhatsApp para um atendimento rápido e personalizado.
              </p>
              <Button
                asChild
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <a
                  href="https://wa.me/5569996057070"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Falar no WhatsApp
                </a>
              </Button>
              
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  Resposta rápida durante nosso horário de atendimento
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
