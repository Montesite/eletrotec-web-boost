import { Instagram, Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Eletrotec" className="h-12 w-auto" />
                <span className="text-xl font-bold">Eletrotec</span>
              </div>
              <p className="text-white/80 leading-relaxed">
                Soluções completas em serviços elétricos e venda de materiais para residências e indústrias.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Contato</h3>
              <div className="space-y-3">
                <a
                  href="https://wa.me/5569996057070"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (69) 99605-7070
                </a>
                <a
                  href="mailto:eletrotec0025@gmail.com"
                  className="flex items-center gap-2 text-white/80 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  eletrotec0025@gmail.com
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Redes sociais</h3>
              <a
                href="https://www.instagram.com/eletrotec_pb?igsh=MWFsc2gwYzR6d3ZiNA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/80 hover:text-primary transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @eletrotec_pb
              </a>
            </div>
          </div>

          <div className="pt-8 border-t border-white/20">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-sm">
                © {new Date().getFullYear()} Eletrotec. Todos os direitos reservados.
              </p>
              <p className="text-white/60 text-sm">
                CNPJ: 33.178.061/0001-00
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
