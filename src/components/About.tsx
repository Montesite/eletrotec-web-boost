import { CheckCircle2, Zap, Shield, Clock } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Atendimento rápido",
      description: "Equipe ágil e eficiente para resolver suas necessidades"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Segurança garantida",
      description: "Todos os serviços seguindo normas técnicas e de segurança"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Horário flexível",
      description: "Segunda a sexta das 07h às 18h para melhor atendê-lo"
    }
  ];

  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Sobre a Eletrotec
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Empresa especializada em serviços elétricos e venda de materiais
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div className="space-y-6 animate-slide-up">
              <h3 className="text-2xl font-semibold text-foreground">
                Nossa história
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Somos uma empresa que iniciou há pouco tempo, porém está crescendo rapidamente no mercado. 
                Oferecemos serviços de manutenção em obras e venda de materiais elétricos com compromisso 
                e dedicação em cada projeto.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Nossa missão é fornecer soluções elétricas completas, desde instalações residenciais até 
                projetos industriais, sempre com foco na qualidade, segurança e satisfação dos nossos clientes.
              </p>
              <div className="flex items-center gap-3 pt-4">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Profissionais qualificados</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Materiais de primeira qualidade</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">Atendimento personalizado</span>
              </div>
            </div>

            <div className="grid gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg text-primary">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-card-foreground mb-2">
                        {feature.title}
                      </h4>
                      <p className="text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
