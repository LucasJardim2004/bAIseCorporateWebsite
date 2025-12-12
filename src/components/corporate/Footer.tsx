import { ArrowRight, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    produto: [
      { label: 'Funcionalidades', href: '#' },
      { label: 'Preços', href: '#' },
      { label: 'Segurança', href: '#' },
      { label: 'Atualizações', href: '#' }
    ],
    empresa: [
      { label: 'Sobre Nós', href: '#' },
      { label: 'Carreiras', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Imprensa', href: '#' }
    ],
    suporte: [
      { label: 'Central de Ajuda', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: 'Contacto', href: '#' },
      { label: 'Status', href: '#' }
    ],
    legal: [
      { label: 'Privacidade', href: '#' },
      { label: 'Termos de Uso', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Licenças', href: '#' }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' }
  ];

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      {/* CTA Secundário */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="rounded-2xl p-8 md:p-12 text-center relative overflow-hidden" style={{ backgroundColor: '#011F3D' }}>
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                backgroundSize: '40px 40px'
              }} />
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl text-white mb-4">
                Pronto para Transformar a Sua Gestão Académica?
              </h2>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Junte-se a milhares de estudantes e docentes que já otimizaram 
                o seu dia-a-dia académico com a baise.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 rounded-lg text-white inline-flex items-center justify-center gap-2 transition-all hover:shadow-xl" style={{ backgroundColor: '#0E9CD0' }}>
                  Começar Gratuitamente
                  <ArrowRight size={20} />
                </button>
                <button className="px-8 py-4 rounded-lg border-2 border-white text-white hover:bg-white transition-all" style={{ color: 'white' }}>
                  Agendar Demonstração
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0E9CD0' }}>
                <span className="text-white text-xl">B</span>
              </div>
              <span className="text-2xl" style={{ color: '#011F3D' }}>baise</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-sm">
              A plataforma líder em gestão académica que conecta estudantes, 
              docentes e instituições.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <Mail size={18} className="mt-1" style={{ color: '#0E9CD0' }} />
                <span>contacto@baise.pt</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <Phone size={18} className="mt-1" style={{ color: '#0E9CD0' }} />
                <span>+351 XXX XXX XXX</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600 dark:text-gray-400">
                <MapPin size={18} className="mt-1" style={{ color: '#0E9CD0' }} />
                <span>Lisboa, Portugal</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg flex items-center justify-center transition-all hover:shadow-lg"
                  style={{ backgroundColor: '#0E9CD0' }}
                >
                  <social.icon size={18} className="text-white" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h3 className="mb-4" style={{ color: '#011F3D' }}>Produto</h3>
            <ul className="space-y-3">
              {footerLinks.produto.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4" style={{ color: '#011F3D' }}>Empresa</h3>
            <ul className="space-y-3">
              {footerLinks.empresa.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4" style={{ color: '#011F3D' }}>Suporte</h3>
            <ul className="space-y-3">
              {footerLinks.suporte.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4" style={{ color: '#011F3D' }}>Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-center md:text-left">
              © 2024 baise. Todos os direitos reservados.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                Privacidade
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                Termos
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[#0E9CD0] transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
