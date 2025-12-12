import { Header } from '../components/corporate/Header';
import { Footer } from '../components/corporate/Footer';
import { Users, Target, Heart, Award, Calendar, TrendingUp, Globe, Shield } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface AboutPageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function AboutPage({ currentPage, onNavigate }: AboutPageProps) {
  const timeline = [
    {
      year: 'Jan 2025',
      title: 'Início do Projeto',
      description: 'Um grupo de 6 estudantes de Informática e Gestão de Empresas decide transformar uma frustração comum num projeto académico ambicioso.',
      color: '#0E9CD0'
    },
    {
      year: 'Fev 2025',
      title: 'Desenvolvimento',
      description: 'Primeiras versões da plataforma. Testes internos e validação do conceito com colegas e docentes.',
      color: '#0A7CB6'
    },
    {
      year: 'Mar 2025',
      title: 'Fase Beta',
      description: 'Lançamento de testes beta com early adopters. Recolha de feedback e iteração rápida.',
      color: '#094A78'
    },
    {
      year: 'Jun 2025',
      title: 'Apresentação Académica',
      description: 'Apresentação do projeto na faculdade. Validação técnica e reconhecimento do potencial.',
      color: '#0959A6'
    },
    {
      year: '2026-2030',
      title: 'Expansão Nacional',
      description: 'Roadmap para expansão gradual. Meta: estar presente em todas as faculdades portuguesas até 2030.',
      color: '#0E9CD0'
    }
  ];

  const team = [
    {
      name: 'Miguel Rodrigues',
      role: 'Developer • Informática',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      bio: 'Estudante e trabalhador com experiência em desenvolvimento full-stack.',
      color: '#0E9CD0'
    },
    {
      name: 'Sofia Martins',
      role: 'Developer • Gestão de Empresas',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      bio: 'Combina gestão e tecnologia, especializada em React e estratégia de produto.',
      color: '#0A7CB6'
    },
    {
      name: 'Ricardo Santos',
      role: 'Developer • Informática',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      bio: 'Trabalhador na área tech, focado em UX/UI e desenvolvimento frontend.',
      color: '#094A78'
    },
    {
      name: 'Ana Costa',
      role: 'Developer • Gestão de Empresas',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      bio: 'Experiência profissional em gestão de projetos e desenvolvimento.',
      color: '#0959A6'
    },
    {
      name: 'João Ferreira',
      role: 'Developer • Informática',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      bio: 'Trabalhador na área de sistemas, especialista em backend e infraestrutura.',
      color: '#0E9CD0'
    },
    {
      name: 'Mariana Silva',
      role: 'Developer • Gestão de Empresas',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      bio: 'Background em marketing digital e desenvolvimento web.',
      color: '#0A7CB6'
    }
  ];

  const values = [
    {
      icon: Target,
      title: 'Foco no Cliente',
      description: 'Colocamos estudantes e docentes no centro de tudo o que fazemos.',
      color: '#0E9CD0'
    },
    {
      icon: Heart,
      title: 'Paixão pela Educação',
      description: 'Acreditamos no poder transformador da educação de qualidade.',
      color: '#0A7CB6'
    },
    {
      icon: TrendingUp,
      title: 'Inovação Contínua',
      description: 'Investimos constantemente em novas funcionalidades e tecnologias.',
      color: '#094A78'
    },
    {
      icon: Shield,
      title: 'Transparência',
      description: 'Comunicamos abertamente com a nossa comunidade sobre desafios e sucessos.',
      color: '#0959A6'
    },
    {
      icon: Users,
      title: 'Colaboração',
      description: 'Valorizamos o trabalho em equipa e a partilha de conhecimento.',
      color: '#0E9CD0'
    },
    {
      icon: Globe,
      title: 'Inclusão',
      description: 'Construímos uma plataforma acessível para todos os utilizadores.',
      color: '#0A7CB6'
    }
  ];

  const stats = [
    { value: 'Beta', label: 'Fase de Desenvolvimento', icon: TrendingUp, color: '#0E9CD0' },
    { value: '2030', label: 'Meta Nacional', icon: Globe, color: '#0A7CB6' },
    { value: '6', label: 'Membros de Equipa', icon: Users, color: '#094A78' },
    { value: '100%', label: 'Faculdades PT', icon: Award, color: '#0959A6' }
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
            <div className="max-w-4xl mx-auto text-center text-white">
              <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: '#0E9CD0' }}>
                Sobre a baise
              </div>
              <h1 className="text-4xl md:text-6xl mb-6">
                Um Projeto Académico com Visão de Futuro
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Desenvolvido por estudantes, para estudantes. A nossa missão é estar em todas as \n                faculdades portuguesas até 2030, transformando a gestão académica para sempre.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg mb-3" style={{ backgroundColor: `${stat.color}20` }}>
                    <stat.icon size={24} style={{ color: stat.color }} />
                  </div>
                  <div className="text-3xl md:text-4xl mb-2" style={{ color: stat.color }}>
                    {stat.value}
                  </div>
                  <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl mb-8 text-center" style={{ color: '#011F3D' }}>
                A Nossa História
              </h2>
              
              <div className="prose prose-lg max-w-none">
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  A baise começou em 2025 como um projeto académico de Informática e Gestão de Empresas. \n                  Seis estudantes-trabalhadores, com experiência no mercado, cansados de perder prazos, de \n                  procurar informações em mil sítios diferentes, e de ver docentes a passar horas em tarefas \n                  administrativas, decidiram fazer algo diferente.
                </p>
                
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  Este não é apenas mais um trabalho da faculdade. É a nossa resposta a um problema \n                  real que afeta milhares de estudantes e docentes em Portugal todos os dias. \n                  Sistemas fragmentados, informação espalhada, stress desnecessário – queríamos mudar isto.
                </p>

                <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                  Transformámos a nossa frustração numa visão ambiciosa: criar a plataforma de gestão \n                  académica que todos nós gostaríamos de ter desde o primeiro dia de universidade. \n                  Algo simples, intuitivo e que realmente funciona.
                </p>

                <p className="text-xl text-gray-600 dark:text-gray-400">
                  A meta? Estar presente em todas as faculdades portuguesas até 2030. É ambicioso? Sim. \n                  É possível? Acreditamos que sim. E estamos a trabalhar todos os dias para tornar esta \n                  visão realidade.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl md:text-5xl mb-16 text-center" style={{ color: '#011F3D' }}>
              A Nossa Jornada
            </h2>

            <div className="max-w-4xl mx-auto">
              {timeline.map((item, index) => (
                <div key={index} className="relative pl-8 md:pl-32 pb-12 last:pb-0">
                  {/* Timeline Line */}
                  {index !== timeline.length - 1 && (
                    <div 
                      className="absolute left-6 md:left-14 top-12 bottom-0 w-0.5"
                      style={{ backgroundColor: `${item.color}30` }}
                    />
                  )}
                  
                  {/* Timeline Dot */}
                  <div 
                    className="absolute left-0 md:left-8 top-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: item.color }}
                  >
                    <Calendar size={20} className="text-white" />
                  </div>

                  {/* Content */}
                  <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all">
                    <div className="text-2xl mb-2" style={{ color: item.color }}>
                      {item.year}
                    </div>
                    <h3 className="text-xl mb-3" style={{ color: '#011F3D' }}>
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                Os Nossos Valores
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Princípios que guiam todas as nossas decisões e ações.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 dark:border-gray-800"
                >
                  <div
                    className="w-14 h-14 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${value.color}20` }}
                  >
                    <value.icon size={28} style={{ color: value.color }} />
                  </div>
                  <h3 className="text-xl mb-3" style={{ color: '#011F3D' }}>
                    {value.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                Conheça a Nossa Equipa
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Pessoas apaixonadas por educação e tecnologia, dedicadas a criar a melhor experiência para si.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="relative h-64 overflow-hidden">
                    <ImageWithFallback
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-xl mb-1">{member.name}</h3>
                      <p className="text-sm opacity-90">{member.role}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-600 dark:text-gray-400">
                      {member.bio}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Culture Section */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
                    Como Trabalhamos
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Como projeto académico, trabalhamos com paixão e dedicação. Cada membro da equipa \n                    contribui com as suas competências únicas, e todos partilhamos a mesma visão: criar \n                    algo que realmente faça a diferença.
                  </p>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-6">
                    Organizamos sprints semanais, testamos constantemente com utilizadores reais, e \n                    iteramos rapidamente com base no feedback. Somos ágeis, transparentes e focados \n                    em resolver problemas reais.
                  </p>
                  <button 
                    onClick={() => onNavigate('careers')}
                    className="px-8 py-4 rounded-lg text-white transition-all hover:shadow-xl"
                    style={{ backgroundColor: '#0E9CD0' }}
                  >
                    Quer Colaborar Connosco?
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-4">
                    <div className="bg-gradient-to-br from-[#0E9CD0] to-[#094A78] rounded-xl p-6 text-white h-48 flex flex-col justify-between">
                      <Users size={32} />
                      <div>
                        <div className="text-2xl mb-1">6</div>
                        <div className="text-sm opacity-90">Membros Core</div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-[#094A78] to-[#011F3D] rounded-xl p-6 text-white h-32 flex flex-col justify-between">
                      <Globe size={24} />
                      <div>
                        <div className="text-xl mb-1">2025</div>
                        <div className="text-xs opacity-90">Ano de Início</div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4 pt-8">
                    <div className="bg-gradient-to-br from-[#0A7CB6] to-[#0959A6] rounded-xl p-6 text-white h-32 flex flex-col justify-between">
                      <Award size={24} />
                      <div>
                        <div className="text-xl mb-1">Beta</div>
                        <div className="text-xs opacity-90">Fase Atual</div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-[#0959A6] to-[#0E9CD0] rounded-xl p-6 text-white h-48 flex flex-col justify-between">
                      <TrendingUp size={32} />
                      <div>
                        <div className="text-2xl mb-1">2030</div>
                        <div className="text-sm opacity-90">Meta Nacional</div>
                      </div>
                    </div>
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