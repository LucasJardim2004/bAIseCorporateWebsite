import { BookOpen, Calendar, MessageSquare, FileText, BarChart, Bot, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Services() {
  const services = [
    {
      icon: BookOpen,
      title: 'Gestão de Unidades Curriculares',
      description: 'Nunca mais perca materiais de aulas. Tudo organizado automaticamente por UC, tema e data.',
      color: '#0E9CD0',
      image: 'https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjMwOTkxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: Calendar,
      title: 'Calendário Inteligente',
      description: 'Receba notificações antes de cada prazo. Nunca mais chegue atrasado a uma aula ou entrega.',
      color: '#0A7CB6',
      image: 'https://images.unsplash.com/photo-1762330917056-e69b34329ddf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWR1Y2F0aW9uJTIwcGxhdGZvcm18ZW58MXx8fHwxNzYzMTQ2OTMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: MessageSquare,
      title: 'Comunicação Direta',
      description: 'Fale com docentes e colegas sem trocar de app. Tudo no mesmo sítio, organizado por UC.',
      color: '#094A78',
      image: 'https://images.unsplash.com/photo-1712159018726-4564d92f3ec2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjBzdXBwb3J0fGVufDF8fHx8MTc2MzA5ODE0MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: FileText,
      title: 'Submissão de Trabalhos',
      description: 'Submeta trabalhos em segundos. Receba feedback dos docentes diretamente na plataforma.',
      color: '#0959A6',
      image: 'https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaW5ub3ZhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzYzMTM2NjE1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: BarChart,
      title: 'Acompanhe o Seu Progresso',
      description: 'Veja exatamente onde está em cada UC. Identifique pontos a melhorar antes dos exames.',
      color: '#0E9CD0',
      image: 'https://images.unsplash.com/photo-1758518729685-f88df7890776?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NjMxMjQzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      icon: Bot,
      title: 'Assistente IA 24/7',
      description: 'Tire dúvidas a qualquer hora. O assistente responde perguntas sobre matéria, prazos e muito mais.',
      color: '#0A7CB6',
      image: 'https://images.unsplash.com/photo-1581093805071-a04e696db334?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW18ZW58MXx8fHwxNzYzMTQ2NzY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: '#0E9CD0', color: 'white' }}>
            Funcionalidades
          </div>
          <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
            Tudo o Que Precisa. Nada Que Não Precise.
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Construído especificamente para resolver os problemas reais de estudantes e docentes. 
            Sem complicações, sem curvas de aprendizagem.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-800"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                />
                <div
                  className="absolute top-4 right-4 w-12 h-12 rounded-lg flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: service.color }}
                >
                  <service.icon size={24} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl mb-3" style={{ color: '#011F3D' }}>
                  {service.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {service.description}
                </p>
                <button
                  className="flex items-center gap-2 transition-colors group-hover:gap-3 duration-300"
                  style={{ color: service.color }}
                >
                  Saber Mais
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden" style={{ backgroundColor: '#011F3D' }}>
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl md:text-4xl mb-4">
              Pronto Para Simplificar a Sua Vida Académica?
            </h3>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Experimente a plataforma e descubra como podemos transformar a gestão do seu dia-a-dia académico.
            </p>
            <button className="px-8 py-4 rounded-lg text-white inline-flex items-center gap-2 transition-all hover:shadow-xl" style={{ backgroundColor: '#0E9CD0' }}>
              Saber Mais Sobre a Baise
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}