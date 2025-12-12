import { Header } from '../components/corporate/Header';
import { Footer } from '../components/corporate/Footer';
import { Briefcase, MapPin, Clock, ArrowRight, Heart, Zap, Users, Trophy, Coffee, Laptop, TrendingUp, Home } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface CareersPageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function CareersPage({ currentPage, onNavigate }: CareersPageProps) {
  const positions = [
    {
      title: 'Beta Tester - Estudantes',
      department: 'Testes & Qualidade',
      location: 'Remoto (Portugal)',
      type: 'Voluntário',
      description: 'Procuramos estudantes universitários para testarem a plataforma e darem feedback valioso sobre a experiência de utilização.',
      requirements: ['Ser estudante universitário', 'Disponibilidade de 2-3h/semana', 'Interesse em tecnologia educativa', 'Espírito crítico'],
      color: '#0E9CD0'
    },
    {
      title: 'Beta Tester - Docentes',
      department: 'Testes & Qualidade',
      location: 'Remoto (Portugal)',
      type: 'Voluntário',
      description: 'Procuramos docentes do ensino superior interessados em testar funcionalidades específicas para professores.',
      requirements: ['Ser docente no ensino superior', 'Experiência com plataformas digitais', 'Disponibilidade para feedback', 'Interesse em inovação educativa'],
      color: '#0A7CB6'
    },
    {
      title: 'Tester de Usabilidade',
      department: 'Testes & UX',
      location: 'Remoto',
      type: 'Voluntário',
      description: 'Ajude-nos a melhorar a interface e experiência de utilizador através de testes de usabilidade e sessões de feedback.',
      requirements: ['Interesse em UX/UI', 'Capacidade analítica', 'Comunicação clara', 'Disponibilidade para sessões online'],
      color: '#094A78'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header currentPage={currentPage} onNavigate={onNavigate} />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden" style={{ backgroundColor: '#011F3D' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: '#0E9CD0' }}>
                  Carreiras na baise
                </div>
                <h1 className="text-4xl md:text-6xl mb-6">
                  Ajude-nos a Construir o Futuro da Educação
                </h1>
                <p className="text-xl text-gray-300 mb-8">
                  Procuramos testers voluntários para nos ajudarem a melhorar a plataforma. Seja parte \n                  desta jornada e contribua para revolucionar a gestão académica em Portugal.
                </p>
                <button className="px-8 py-4 rounded-lg text-white flex items-center gap-2 transition-all hover:shadow-xl" style={{ backgroundColor: '#0E9CD0' }}>
                  Ver Vagas Abertas
                  <ArrowRight size={20} />
                </button>
              </div>

              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
                    alt="Equipa baise"
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl mb-2" style={{ color: '#0E9CD0' }}>6</div>
                <div className="text-gray-600 dark:text-gray-400">Membros Core</div>
              </div>
              <div>
                <div className="text-4xl mb-2" style={{ color: '#0A7CB6' }}>Beta</div>
                <div className="text-gray-600 dark:text-gray-400">Fase Atual</div>
              </div>
              <div>
                <div className="text-4xl mb-2" style={{ color: '#094A78' }}>100%</div>
                <div className="text-gray-600 dark:text-gray-400">Remoto</div>
              </div>
              <div>
                <div className="text-4xl mb-2" style={{ color: '#0959A6' }}>2030</div>
                <div className="text-gray-600 dark:text-gray-400">Meta Nacional</div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                Os Nossos Valores
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Princípios que guiam o nosso dia-a-dia e cultura organizacional.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#0E9CD020' }}
                >
                  <Users size={32} style={{ color: '#0E9CD0' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Trabalho em Equipa
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Colaboração e partilha de conhecimento
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#0A7CB620' }}
                >
                  <Zap size={32} style={{ color: '#0A7CB6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Inovação Constante
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Experimentação e melhoria contínua
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#094A7820' }}
                >
                  <Heart size={32} style={{ color: '#094A78' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Impacto Positivo
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Transformar a educação para melhor
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800 text-center"
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: '#0959A620' }}
                >
                  <Trophy size={32} style={{ color: '#0959A6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Excelência
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Compromisso com a qualidade
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                Benefícios e Vantagens
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Cuidamos da nossa equipa porque acreditamos que pessoas felizes criam produtos incríveis.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#0E9CD020' }}
                >
                  <Home size={24} style={{ color: '#0E9CD0' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Trabalho Remoto
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Flexibilidade total para trabalhar de onde quiser
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#0A7CB620' }}
                >
                  <Coffee size={24} style={{ color: '#0A7CB6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Horários Flexíveis
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Organize o seu tempo da forma que funcionar melhor para si
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#094A7820' }}
                >
                  <TrendingUp size={24} style={{ color: '#094A78' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Crescimento Profissional
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Planos de carreira claros e oportunidades de desenvolvimento
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#0959A620' }}
                >
                  <Laptop size={24} style={{ color: '#0959A6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Equipamento Premium
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  MacBook Pro e todo o equipamento que precisar
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#0E9CD020' }}
                >
                  <Heart size={24} style={{ color: '#0E9CD0' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Seguro de Saúde
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Cobertura de saúde completa para si e família
                </p>
              </div>
              <div
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all"
              >
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                  style={{ backgroundColor: '#0A7CB620' }}
                >
                  <Trophy size={24} style={{ color: '#0A7CB6' }} />
                </div>
                <h3 className="text-xl mb-2" style={{ color: '#011F3D' }}>
                  Formação Contínua
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Orçamento anual para cursos, conferências e certificações
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                Vagas Abertas
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Encontre a posição perfeita para si e candidate-se hoje.
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-6">
              {positions.map((position, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-xl transition-all border border-gray-100 dark:border-gray-800"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-12 h-12 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${position.color}20` }}
                        >
                          <Briefcase size={24} style={{ color: position.color }} />
                        </div>
                        <div>
                          <h3 className="text-2xl" style={{ color: '#011F3D' }}>
                            {position.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {position.department}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <MapPin size={16} />
                          <span>{position.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <Clock size={16} />
                          <span>{position.type}</span>
                        </div>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        {position.description}
                      </p>

                      <div>
                        <h4 className="text-sm uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                          Requisitos:
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {position.requirements.map((req, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 rounded-full text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                            >
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <button
                      className="px-6 py-3 rounded-lg text-white transition-all hover:shadow-lg flex items-center gap-2 justify-center md:justify-start whitespace-nowrap"
                      style={{ backgroundColor: position.color }}
                    >
                      Candidatar
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                    Junte-se a Uma Equipa Incrível
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Na baise, acreditamos que o melhor trabalho surge quando as pessoas se sentem 
                    valorizadas, desafiadas e apoiadas. Cultivamos uma cultura de aprendizagem contínua, 
                    autonomia e impacto real.
                  </p>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Não encontrou a vaga perfeita? Envie-nos o seu CV na mesma! Estamos sempre à 
                    procura de talento excecional para juntar à equipa.
                  </p>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-8 py-4 rounded-lg border-2 transition-all hover:shadow-lg"
                    style={{ borderColor: '#0E9CD0', color: '#0E9CD0' }}
                  >
                    Candidatura Espontânea
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400"
                      alt="Equipa"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400"
                      alt="Equipa"
                      className="w-full h-32 object-cover rounded-xl"
                    />
                  </div>
                  <div className="space-y-4 pt-8">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=400"
                      alt="Equipa"
                      className="w-full h-32 object-cover rounded-xl"
                    />
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=400"
                      alt="Equipa"
                      className="w-full h-48 object-cover rounded-xl"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}