import { Lightbulb, Plug, Boxes, Settings } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: <Plug className="w-10 h-10" />,
      title: "Instalações elétricas",
      description: "Instalação completa de tomadas e interruptores para ambientes residenciais e comerciais com segurança e eficiência"
    },
    {
      icon: <Lightbulb className="w-10 h-10" />,
      title: "Iluminação profissional",
      description: "Projetos de iluminação residencial e industrial, otimizando consumo de energia e criando ambientes adequados"
    },
    {
      icon: <Settings className="w-10 h-10" />,
      title: "Montagem de quadros",
      description: "Montagem e instalação de quadros de distribuição elétrica seguindo todas as normas técnicas de segurança"
    },
    {
      icon: <Boxes className="w-10 h-10" />,
      title: "Venda de materiais",
      description: "Fornecimento de materiais elétricos de alta qualidade das melhores marcas do mercado com preços competitivos"
    }
  ];

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos serviços
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Soluções completas em instalações elétricas e materiais para seu projeto
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 border-border hover:border-primary/50 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="mb-4 inline-flex p-4 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl mb-2 text-card-foreground">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href="https://wa.me/5569996057070"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium transition-colors group-hover:gap-2 gap-1"
                  >
                    Solicitar orçamento
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
