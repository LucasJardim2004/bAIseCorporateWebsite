import { Header } from '../components/corporate/Header';
import { Footer } from '../components/corporate/Footer';
import { Calendar, Clock, ArrowRight, User, Tag, TrendingUp, Search } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

interface BlogPageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function BlogPage({ currentPage, onNavigate }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todos');

  const categories = ['Todos', 'Produto', 'Educação', 'Tecnologia', 'Dicas', 'Empresa'];

  const blogPosts = [
    {
      title: '10 Dicas para Gerir o Tempo Académico de Forma Eficiente',
      excerpt: 'Descubra estratégias comprovadas para otimizar o seu tempo de estudo e alcançar melhores resultados académicos sem stress.',
      author: 'Mariana Silva',
      date: '12 Nov 2024',
      readTime: '8 min',
      category: 'Dicas',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800',
      color: '#0E9CD0',
      featured: true
    },
    {
      title: 'Como a IA Está a Transformar a Educação Superior',
      excerpt: 'Exploramos o impacto da inteligência artificial no ensino superior e como as instituições se estão a adaptar.',
      author: 'Ricardo Santos',
      date: '10 Nov 2024',
      readTime: '6 min',
      category: 'Tecnologia',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
      color: '#0A7CB6',
      featured: false
    },
    {
      title: 'O Futuro da Gestão Académica Digital',
      excerpt: 'Tendências e previsões para os próximos anos na digitalização da gestão académica.',
      author: 'Miguel Rodrigues',
      date: '8 Nov 2024',
      readTime: '10 min',
      category: 'Educação',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800',
      color: '#094A78',
      featured: false
    },
    {
      title: 'Nova Funcionalidade: Calendário Inteligente',
      excerpt: 'Conheça o novo calendário que aprende com os seus hábitos e sugere horários de estudo otimizados.',
      author: 'Sofia Martins',
      date: '5 Nov 2024',
      readTime: '5 min',
      category: 'Produto',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
      color: '#0959A6',
      featured: false
    },
    {
      title: 'Metodologias de Estudo Mais Eficazes Segundo a Ciência',
      excerpt: 'Baseado em estudos científicos, apresentamos as técnicas de estudo com maior taxa de sucesso.',
      author: 'Ana Costa',
      date: '3 Nov 2024',
      readTime: '12 min',
      category: 'Educação',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800',
      color: '#0E9CD0',
      featured: false
    },
    {
      title: 'Por Dentro da baise: Como Construímos Nossa Plataforma',
      excerpt: 'Um olhar técnico sobre a arquitetura e tecnologias que tornam a baise possível.',
      author: 'João Ferreira',
      date: '1 Nov 2024',
      readTime: '15 min',
      category: 'Tecnologia',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800',
      color: '#0A7CB6',
      featured: false
    },
    {
      title: 'Histórias de Sucesso: Universidades que Transformaram a Gestão',
      excerpt: 'Cases de sucesso de instituições que melhoraram significativamente seus processos com a baise.',
      author: 'Mariana Silva',
      date: '29 Out 2024',
      readTime: '7 min',
      category: 'Empresa',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800',
      color: '#094A78',
      featured: false
    },
    {
      title: 'Guia Completo: Primeiros Passos na Plataforma baise',
      excerpt: 'Tutorial passo a passo para novos utilizadores aproveitarem ao máximo todas as funcionalidades.',
      author: 'Ana Costa',
      date: '27 Out 2024',
      readTime: '10 min',
      category: 'Dicas',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
      color: '#0959A6',
      featured: false
    },
    {
      title: 'Segurança de Dados na Educação: O Que Precisa Saber',
      excerpt: 'Como protegemos os dados dos nossos utilizadores e a importância da privacidade no ambiente académico.',
      author: 'Ricardo Santos',
      date: '25 Out 2024',
      readTime: '9 min',
      category: 'Tecnologia',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800',
      color: '#0E9CD0',
      featured: false
    }
  ];

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  const filteredPosts = selectedCategory === 'Todos' 
    ? regularPosts 
    : regularPosts.filter(post => post.category === selectedCategory);

  const popularTags = [
    { name: 'Gestão Académica', count: 24 },
    { name: 'Produtividade', count: 18 },
    { name: 'IA', count: 15 },
    { name: 'Dicas de Estudo', count: 22 },
    { name: 'Tecnologia', count: 20 },
    { name: 'Educação Digital', count: 16 }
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
                Blog & Notícias
              </div>
              <h1 className="text-4xl md:text-6xl mb-6">
                Insights sobre Educação e Tecnologia
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Artigos, dicas e novidades para estudantes, docentes e instituições que querem 
                estar na vanguarda da gestão académica.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Pesquisar artigos..."
                    className="w-full pl-12 pr-4 py-4 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-12 bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-4">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp size={20} style={{ color: '#0E9CD0' }} />
                <span className="text-sm uppercase tracking-wider" style={{ color: '#0E9CD0' }}>
                  Em Destaque
                </span>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <ImageWithFallback
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span 
                        className="px-3 py-1 rounded-full text-sm text-white"
                        style={{ backgroundColor: featuredPost.color }}
                      >
                        {featuredPost.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-8 md:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400 mb-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span className="text-sm">{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} />
                        <span className="text-sm">{featuredPost.readTime}</span>
                      </div>
                    </div>
                    <h2 className="text-3xl mb-4" style={{ color: '#011F3D' }}>
                      {featuredPost.title}
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <User size={16} />
                        <span className="text-sm">{featuredPost.author}</span>
                      </div>
                      <button 
                        className="flex items-center gap-2 transition-all hover:gap-3 duration-300"
                        style={{ color: featuredPost.color }}
                      >
                        Ler Artigo
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Categories Filter */}
        <section className="py-8 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-lg transition-all ${
                    selectedCategory === category
                      ? 'text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                  style={selectedCategory === category ? { backgroundColor: '#0E9CD0' } : {}}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Posts */}
              <div className="lg:col-span-2">
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredPosts.map((post, index) => (
                    <article
                      key={index}
                      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-800"
                    >
                      <div className="relative h-48 overflow-hidden">
                        <ImageWithFallback
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <span 
                            className="px-3 py-1 rounded-full text-sm text-white"
                            style={{ backgroundColor: post.color }}
                          >
                            {post.category}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 mb-3">
                          <div className="flex items-center gap-1">
                            <Calendar size={14} />
                            <span>{post.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            <span>{post.readTime}</span>
                          </div>
                        </div>
                        <h3 className="text-xl mb-3 line-clamp-2" style={{ color: '#011F3D' }}>
                          {post.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <User size={14} />
                            <span>{post.author}</span>
                          </div>
                          <button 
                            className="flex items-center gap-2 transition-colors group-hover:gap-3 duration-300 text-sm"
                            style={{ color: post.color }}
                          >
                            Ler Mais
                            <ArrowRight size={14} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                  <button className="px-8 py-3 rounded-lg border-2 transition-all hover:shadow-lg" style={{ borderColor: '#0E9CD0', color: '#0E9CD0' }}>
                    Carregar Mais Artigos
                  </button>
                </div>
              </div>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Newsletter */}
                <div className="bg-gradient-to-br from-[#0E9CD0] to-[#094A78] rounded-2xl p-8 text-white">
                  <h3 className="text-2xl mb-4">Newsletter</h3>
                  <p className="mb-6 opacity-90">
                    Receba os melhores artigos e novidades diretamente no seu email.
                  </p>
                  <input
                    type="email"
                    placeholder="O seu email"
                    className="w-full px-4 py-3 rounded-lg mb-3 text-gray-900"
                  />
                  <button className="w-full px-4 py-3 rounded-lg bg-white text-[#0E9CD0] transition-all hover:shadow-lg">
                    Subscrever
                  </button>
                </div>

                {/* Popular Tags */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                  <div className="flex items-center gap-2 mb-6">
                    <Tag size={20} style={{ color: '#0E9CD0' }} />
                    <h3 className="text-xl" style={{ color: '#011F3D' }}>Tags Populares</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularTags.map((tag, index) => (
                      <button
                        key={index}
                        className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-[#0E9CD0] hover:text-white transition-all text-sm"
                      >
                        {tag.name} ({tag.count})
                      </button>
                    ))}
                  </div>
                </div>

                {/* Recent Posts */}
                <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800">
                  <h3 className="text-xl mb-6" style={{ color: '#011F3D' }}>Artigos Recentes</h3>
                  <div className="space-y-4">
                    {regularPosts.slice(0, 4).map((post, index) => (
                      <div key={index} className="group cursor-pointer">
                        <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                          {post.date}
                        </div>
                        <h4 className="text-gray-900 dark:text-white group-hover:text-[#0E9CD0] transition-colors line-clamp-2">
                          {post.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
