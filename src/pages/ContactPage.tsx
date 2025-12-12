import { Header } from '../components/corporate/Header';
import { Footer } from '../components/corporate/Footer';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface ContactPageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function ContactPage({ currentPage, onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Geral',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio do formulário
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'Geral',
        message: ''
      });

      // Reset success message after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'contacto@baise.pt',
      description: 'Resposta em até 24 horas',
      color: '#0E9CD0'
    },
    {
      icon: Phone,
      title: 'Telefone',
      value: '+351 XXX XXX XXX',
      description: 'Seg-Sex, 9h-18h',
      color: '#0A7CB6'
    },
    {
      icon: MapPin,
      title: 'Sede',
      value: 'Lisboa, Portugal',
      description: 'Avenida da Liberdade, 123',
      color: '#094A78'
    },
    {
      icon: MessageSquare,
      title: 'Chat ao Vivo',
      value: 'Disponível 24/7',
      description: 'Resposta imediata',
      color: '#0959A6'
    }
  ];

  const officeHours = [
    { day: 'Segunda a Sexta', hours: '9:00 - 18:00' },
    { day: 'Sábado', hours: '10:00 - 14:00' },
    { day: 'Domingo', hours: 'Encerrado' }
  ];

  const departments = [
    { value: 'Geral', label: 'Questão Geral' },
    { value: 'Vendas', label: 'Vendas e Parcerias' },
    { value: 'Suporte', label: 'Suporte Técnico' },
    { value: 'Carreiras', label: 'Carreiras' },
    { value: 'Imprensa', label: 'Imprensa e Media' },
    { value: 'Outro', label: 'Outro Assunto' }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header currentPage={currentPage} onNavigate={onNavigate} />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden" style={{ backgroundColor: '#011F3D' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-4xl mx-auto text-center text-white">
              <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: '#0E9CD0' }}>
                Contacte-nos
              </div>
              <h1 className="text-4xl md:text-6xl mb-6">
                Estamos Aqui Para Ajudar
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Tem alguma questão? Quer saber mais sobre a baise? A nossa equipa está pronta para responder.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactMethods.map((method, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center shadow-sm hover:shadow-lg transition-all"
                >
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${method.color}20` }}
                  >
                    <method.icon size={28} style={{ color: method.color }} />
                  </div>
                  <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                    {method.title}
                  </h3>
                  <p className="mb-1" style={{ color: method.color }}>
                    {method.value}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {method.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form & Info */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
              {/* Form */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-800">
                  <h2 className="text-3xl mb-2" style={{ color: '#011F3D' }}>
                    Envie-nos uma Mensagem
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Preencha o formulário abaixo e entraremos em contacto o mais breve possível.
                  </p>

                  {isSubmitted && (
                    <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                      <p className="text-green-800 dark:text-green-200">
                        ✓ Mensagem enviada com sucesso! Entraremos em contacto em breve.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
                          Nome Completo *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0E9CD0] focus:border-transparent"
                          placeholder="O seu nome"
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0E9CD0] focus:border-transparent"
                          placeholder="seu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0E9CD0] focus:border-transparent"
                          placeholder="+351 XXX XXX XXX"
                        />
                      </div>

                      <div>
                        <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
                          Assunto *
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0E9CD0] focus:border-transparent"
                        >
                          {departments.map((dept) => (
                            <option key={dept.value} value={dept.value}>
                              {dept.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm mb-2 text-gray-700 dark:text-gray-300">
                        Mensagem *
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-[#0E9CD0] focus:border-transparent resize-none"
                        placeholder="Escreva aqui a sua mensagem..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full px-8 py-4 rounded-lg text-white flex items-center justify-center gap-2 transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ backgroundColor: '#0E9CD0' }}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          A Enviar...
                        </>
                      ) : (
                        <>
                          Enviar Mensagem
                          <Send size={20} />
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Sidebar Info */}
              <div className="space-y-6">
                {/* Office Hours */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                  <div className="flex items-center gap-3 mb-6">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: '#0E9CD020' }}
                    >
                      <Clock size={24} style={{ color: '#0E9CD0' }} />
                    </div>
                    <h3 className="text-xl" style={{ color: '#011F3D' }}>
                      Horário de Atendimento
                    </h3>
                  </div>
                  <div className="space-y-3">
                    {officeHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-800 last:border-0">
                        <span className="text-gray-600 dark:text-gray-400">
                          {schedule.day}
                        </span>
                        <span className="text-gray-900 dark:text-white">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Links */}
                <div className="bg-gradient-to-br from-[#0E9CD0] to-[#094A78] rounded-2xl p-6 text-white">
                  <h3 className="text-xl mb-4">Precisa de Ajuda Rápida?</h3>
                  <p className="mb-6 opacity-90">
                    Consulte o nosso FAQ ou documentação para respostas imediatas.
                  </p>
                  <div className="space-y-3">
                    <button
                      onClick={() => onNavigate('faq')}
                      className="w-full px-4 py-3 rounded-lg bg-white text-[#0E9CD0] flex items-center justify-between transition-all hover:shadow-lg"
                    >
                      Ver FAQ
                      <ArrowRight size={18} />
                    </button>
                    <button
                      onClick={() => onNavigate('blog')}
                      className="w-full px-4 py-3 rounded-lg border-2 border-white text-white hover:bg-white hover:text-[#0E9CD0] transition-all flex items-center justify-between"
                    >
                      Tutoriais
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>

                {/* Map Preview */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800">
                  <div className="h-48 bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                      <p className="text-gray-600 dark:text-gray-400">Lisboa, Portugal</p>
                      <p className="text-sm text-gray-500 dark:text-gray-500">Avenida da Liberdade, 123</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <button className="w-full text-center text-[#0E9CD0] hover:underline">
                      Ver no Google Maps
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alternative Contact Options */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl mb-4" style={{ color: '#011F3D' }}>
                Outras Formas de Contacto
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Escolha a forma que for mais conveniente para si.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#0E9CD020' }}>
                  <MessageSquare size={28} style={{ color: '#0E9CD0' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>Chat ao Vivo</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Converse diretamente com a nossa equipa
                </p>
                <button className="px-6 py-2 rounded-lg text-white transition-all hover:shadow-lg" style={{ backgroundColor: '#0E9CD0' }}>
                  Iniciar Chat
                </button>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#0A7CB620' }}>
                  <Mail size={28} style={{ color: '#0A7CB6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>Suporte por Email</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  suporte@baise.pt
                </p>
                <button className="px-6 py-2 rounded-lg border-2 transition-all hover:shadow-lg" style={{ borderColor: '#0A7CB6', color: '#0A7CB6' }}>
                  Enviar Email
                </button>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center">
                <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style={{ backgroundColor: '#094A7820' }}>
                  <Phone size={28} style={{ color: '#094A78' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>Agendar Chamada</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Marque uma demonstração
                </p>
                <button className="px-6 py-2 rounded-lg border-2 transition-all hover:shadow-lg" style={{ borderColor: '#094A78', color: '#094A78' }}>
                  Agendar
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
