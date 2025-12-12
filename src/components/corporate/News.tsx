import { Calendar, ArrowRight, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function News() {
  const news = [
    {
      title: 'baise Lança Nova Funcionalidade de IA',
      excerpt: 'Assistente virtual inteligente agora disponível para todos os utilizadores, tornando a gestão académica ainda mais eficiente.',
      date: '10 Nov 2024',
      category: 'Produto',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      color: '#0E9CD0',
      featured: true
    },
    {
      title: 'Parceria com 20 Novas Universidades',
      excerpt: 'Expansão nacional continua com novas instituições a adotar a plataforma baise.',
      date: '5 Nov 2024',
      category: 'Empresa',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      color: '#0A7CB6',
      featured: false
    },
    {
      title: 'Prémio Melhor Plataforma Educativa 2024',
      excerpt: 'baise reconhecida como a melhor solução de gestão académica do ano.',
      date: '1 Nov 2024',
      category: 'Prémios',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
      color: '#094A78',
      featured: false
    },
    {
      title: 'Nova Versão Mobile com Design Renovado',
      excerpt: 'Experiência mobile completamente redesenhada com foco na usabilidade.',
      date: '28 Out 2024',
      category: 'Produto',
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
      color: '#0959A6',
      featured: false
    }
  ];

  const featuredNews = news.find(n => n.featured);
  const regularNews = news.filter(n => !n.featured);

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: '#0E9CD0', color: 'white' }}>
              Notícias
            </div>
            <h2 className="text-4xl md:text-5xl mb-4" style={{ color: '#011F3D' }}>
              Últimas Novidades
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Mantenha-se atualizado com as últimas notícias e desenvolvimentos.
            </p>
          </div>
        </div>

        {/* Featured News */}
        {featuredNews && (
          <div className="mb-12">
            <div className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-800">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <ImageWithFallback
                    src={featuredNews.image}
                    alt={featuredNews.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span 
                      className="px-3 py-1 rounded-full text-sm text-white"
                      style={{ backgroundColor: featuredNews.color }}
                    >
                      {featuredNews.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-white dark:bg-gray-900 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      <TrendingUp size={14} style={{ color: featuredNews.color }} />
                      <span>Em Destaque</span>
                    </div>
                  </div>
                </div>
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 mb-4">
                    <Calendar size={16} />
                    <span>{featuredNews.date}</span>
                  </div>
                  <h3 className="text-3xl mb-4" style={{ color: '#011F3D' }}>
                    {featuredNews.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                    {featuredNews.excerpt}
                  </p>
                  <button 
                    className="flex items-center gap-2 transition-all hover:gap-3 duration-300"
                    style={{ color: featuredNews.color }}
                  >
                    Ler Mais
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Regular News Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {regularNews.map((item, index) => (
            <div
              key={index}
              className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-800"
            >
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span 
                    className="px-3 py-1 rounded-full text-sm text-white"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-3">
                  <Calendar size={14} />
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl mb-3" style={{ color: '#011F3D' }}>
                  {item.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {item.excerpt}
                </p>
                <button 
                  className="flex items-center gap-2 transition-colors group-hover:gap-3 duration-300"
                  style={{ color: item.color }}
                >
                  Ler Mais
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="px-8 py-3 rounded-lg border-2 transition-all hover:shadow-lg" style={{ borderColor: '#0E9CD0', color: '#0E9CD0' }}>
            Ver Todas as Notícias
          </button>
        </div>
      </div>
    </section>
  );
}
