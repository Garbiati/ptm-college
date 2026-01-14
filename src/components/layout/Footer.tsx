import Image from 'next/image';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="bg-[#0D2137] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo-white.png"
                alt="Portal Telemedicina"
                width={180}
                height={50}
                className="h-12 w-auto"
              />
            </div>
            <p className="text-sm leading-relaxed">
              Plataforma de treinamento para conduta médica em teleconsulta. Capacitando
              profissionais para atendimentos de excelência em telemedicina.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Plataforma</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/training" className="hover:text-[#4A9BD9] transition-colors">
                  Treinamentos
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#4A9BD9] transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#4A9BD9] transition-colors">
                  Suporte
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-[#4A9BD9]">📧</span> treinamentos@portaltelemedicina.com.br
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#4A9BD9]">📞</span> (11) 3136-0830
              </li>
              <li className="flex items-center gap-2">
                <span className="text-[#4A9BD9]">🌐</span>
                <a
                  href="https://portaltelemedicina.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#4A9BD9] transition-colors"
                >
                  portaltelemedicina.com.br
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#1E3A5F] mt-8 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} Portal Telemedicina. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};
