import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Ana Silva',
      role: 'Beta Tester • Estudante de Engenharia',
      photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
      rating: 5,
      comment: 'Testei a plataforma durante o semestre passado e adorei! Finalmente algo feito por quem percebe o caos que é gerir tudo em mil sítios diferentes. Tem muito potencial!',
      color: '#0E9CD0'
    },
    {
      name: 'Prof. João Santos',
      role: 'Early Adopter • Docente de Matemática',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
      rating: 5,
      comment: 'Como docente, vejo o problema todos os dias. Este projeto tem uma visão clara e pode realmente mudar a forma como gerimos o ensino superior. Estou a acompanhar o desenvolvimento.',
      color: '#0A7CB6'
    },
    {
      name: 'Maria Costa',
      role: 'Beta Tester • Estudante de Gestão',
      photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      rating: 5,
      comment: 'A ideia é brilhante! Ter tudo num só lugar ia poupar-me tanto tempo. Ainda está em desenvolvimento mas já dá para ver que vai ser incrível quando estiver completo.',
      color: '#094A78'
    },
    {
      name: 'Carlos Ferreira',
      role: 'Colaborador • Estudante de Informática',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
      rating: 5,
      comment: 'Contribuí com algumas ideias para o projeto. É impressionante ver estudantes a criar algo tão profissional. Acredito mesmo que pode chegar a todas as faculdades!',
      color: '#0959A6'
    },
    {
      name: 'Dra. Teresa Alves',
      role: 'Mentora • Coordenadora IST',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400',
      rating: 5,
      comment: 'Como mentora deste projeto, vejo o potencial imenso. A equipa está focada, a visão é clara e a execução é impressionante para um projeto académico.',
      color: '#0E9CD0'
    },
    {
      name: 'Pedro Oliveira',
      role: 'Beta Tester • Estudante de Design',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      rating: 5,
      comment: 'O design é super clean e moderno. Dá gosto usar! Se isto for adotado pelas faculdades, vai ser um game changer para todos nós.',
      color: '#0A7CB6'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: '#0E9CD0', color: 'white' }}>
            Testemunhos
          </div>
          <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
            O Que Dizem os Nossos Early Adopters
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Feedback real de quem já testou a plataforma e acredita na nossa visão de revolucionar \n            a gestão académica em Portugal.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative"
            >
              {/* Quote Icon */}
              <div
                className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center opacity-20"
                style={{ backgroundColor: testimonial.color }}
              >
                <Quote size={20} style={{ color: testimonial.color }} />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    fill={testimonial.color}
                    style={{ color: testimonial.color }}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                <ImageWithFallback
                  src={testimonial.photo}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl mb-2" style={{ color: '#0E9CD0' }}>Beta</div>
            <div className="text-gray-600 dark:text-gray-400">Fase de Testes</div>
          </div>
          <div>
            <div className="text-4xl mb-2" style={{ color: '#0A7CB6' }}>4.8/5</div>
            <div className="text-gray-600 dark:text-gray-400">Avaliação Testers</div>
          </div>
          <div>
            <div className="text-4xl mb-2" style={{ color: '#094A78' }}>2030</div>
            <div className="text-gray-600 dark:text-gray-400">Meta Nacional</div>
          </div>
          <div>
            <div className="text-4xl mb-2" style={{ color: '#0959A6' }}>100%</div>
            <div className="text-gray-600 dark:text-gray-400">Faculdades PT</div>
          </div>
        </div>
      </div>
    </section>
  );
}