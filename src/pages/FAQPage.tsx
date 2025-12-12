import { Header } from '../components/corporate/Header';
import { Footer } from '../components/corporate/Footer';
import { ChevronDown, Search, HelpCircle, BookOpen, CreditCard, Shield, Users, Settings } from 'lucide-react';
import { useState } from 'react';

interface FAQPageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function FAQPage({ currentPage, onNavigate }: FAQPageProps) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'Todos', label: 'Todas as Perguntas', icon: HelpCircle, color: '#0E9CD0' },
    { id: 'Geral', label: 'Questões Gerais', icon: BookOpen, color: '#0A7CB6' },
    { id: 'Conta', label: 'Conta e Perfil', icon: Users, color: '#094A78' },
    { id: 'Funcionalidades', label: 'Funcionalidades', icon: Settings, color: '#0959A6' },
    { id: 'Pagamento', label: 'Pagamento', icon: CreditCard, color: '#0E9CD0' },
    { id: 'Segurança', label: 'Segurança', icon: Shield, color: '#0A7CB6' }
  ];

  const faqs = [
    {
      category: 'Geral',
      question: 'O que é a baise?',
      answer: 'A baise é uma plataforma completa de gestão académica que conecta estudantes, docentes e instituições de ensino superior. Oferecemos ferramentas para organizar horários, gerir trabalhos, comunicar com colegas e professores, e acompanhar o progresso académico - tudo num único lugar.'
    },
    {
      category: 'Geral',
      question: 'Quem pode utilizar a plataforma?',
      answer: 'A baise é desenhada para três tipos de utilizadores: estudantes universitários que querem organizar melhor os seus estudos, docentes que precisam de gerir turmas e trabalhos, e instituições de ensino que desejam modernizar a sua gestão académica. Cada perfil tem funcionalidades específicas adaptadas às suas necessidades.'
    },
    {
      category: 'Geral',
      question: 'A baise está disponível em dispositivos móveis?',
      answer: 'Sim! A plataforma baise é totalmente responsiva e funciona perfeitamente em qualquer dispositivo - computador, tablet ou smartphone. Estamos também a desenvolver aplicações nativas para iOS e Android que serão lançadas em breve.'
    },
    {
      category: 'Conta',
      question: 'Como crio uma conta?',
      answer: 'Criar uma conta é simples: clique no botão "Começar Gratuitamente", escolha se é estudante ou docente, preencha os seus dados básicos e confirme o seu email. Se a sua instituição já for parceira da baise, pode também fazer login com as credenciais institucionais.'
    },
    {
      category: 'Conta',
      question: 'Posso ter múltiplas contas?',
      answer: 'Não é necessário ter múltiplas contas. Se for simultaneamente estudante e docente, pode alternar entre perfis dentro da mesma conta. Basta aceder às configurações e ativar o modo que pretende utilizar em cada momento.'
    },
    {
      category: 'Conta',
      question: 'Como altero a minha palavra-passe?',
      answer: 'Aceda às Definições da Conta, selecione "Segurança" e clique em "Alterar Palavra-passe". Será necessário confirmar a palavra-passe atual antes de definir uma nova. Por questões de segurança, recomendamos palavras-passe com pelo menos 8 caracteres, incluindo letras, números e símbolos.'
    },
    {
      category: 'Conta',
      question: 'Posso eliminar a minha conta?',
      answer: 'Sim, pode eliminar a sua conta a qualquer momento através das Definições. No entanto, este processo é irreversível e todos os seus dados serão permanentemente apagados. Se tiver dúvidas ou problemas, contacte-nos primeiro - talvez possamos ajudar!'
    },
    {
      category: 'Funcionalidades',
      question: 'Como adiciono as minhas unidades curriculares?',
      answer: 'Na área de Dashboard, clique em "As Minhas Unidades Curriculares" e depois no botão "+". Pode procurar as UCs da sua instituição ou criar manualmente. Adicione o código, nome, docentes e horário. A plataforma sincroniza automaticamente com o calendário.'
    },
    {
      category: 'Funcionalidades',
      question: 'Como funciona o calendário integrado?',
      answer: 'O calendário da baise sincroniza automaticamente com todas as suas UCs, mostrando aulas, prazos de trabalhos, testes e eventos. Pode personalizar cores, receber notificações e até exportar para Google Calendar ou Outlook. O sistema também sugere horários de estudo baseados nos seus padrões.'
    },
    {
      category: 'Funcionalidades',
      question: 'Posso partilhar documentos com colegas?',
      answer: 'Sim! Cada UC tem uma área de partilha onde pode enviar e descarregar materiais. Os docentes podem fazer upload de slides e recursos, enquanto estudantes podem partilhar apontamentos. Tudo é organizado por tópicos e datas para facilitar a pesquisa.'
    },
    {
      category: 'Funcionalidades',
      question: 'Como funcionam as notificações?',
      answer: 'Pode personalizar completamente as notificações nas Definições. Escolha receber alertas sobre prazos de trabalhos, novos anúncios, mensagens de docentes, alterações de horários e muito mais. As notificações podem ser por email, push (no telemóvel) ou dentro da plataforma.'
    },
    {
      category: 'Funcionalidades',
      question: 'O que é o Assistente Virtual?',
      answer: 'O nosso Assistente Virtual usa inteligência artificial para ajudá-lo no dia-a-dia. Pode fazer perguntas sobre prazos, pedir resumos de conteúdos, obter sugestões de estudo e muito mais. É como ter um tutor pessoal disponível 24/7!'
    },
    {
      category: 'Pagamento',
      question: 'A baise é gratuita?',
      answer: 'Oferecemos um plano gratuito robusto com todas as funcionalidades essenciais. Para funcionalidades avançadas como análise de desempenho detalhada, armazenamento ilimitado e assistente IA premium, temos planos pagos a partir de 4.99€/mês. Estudantes têm 50% de desconto!'
    },
    {
      category: 'Pagamento',
      question: 'Que métodos de pagamento aceitam?',
      answer: 'Aceitamos Multibanco, MB Way, cartões de crédito/débito (Visa, Mastercard, American Express) e PayPal. Os pagamentos são processados de forma segura através de parceiros certificados. Também oferecemos planos anuais com desconto.'
    },
    {
      category: 'Pagamento',
      question: 'Posso cancelar a subscrição a qualquer momento?',
      answer: 'Sim, pode cancelar a qualquer momento sem penalizações. Se cancelar, continuará a ter acesso às funcionalidades premium até ao fim do período já pago. Depois disso, a conta volta automaticamente ao plano gratuito, mantendo todos os seus dados.'
    },
    {
      category: 'Pagamento',
      question: 'Há descontos para instituições?',
      answer: 'Sim! Oferecemos condições especiais para instituições de ensino que queiram adotar a baise para todos os seus estudantes e docentes. Contacte a nossa equipa comercial para uma proposta personalizada.'
    },
    {
      category: 'Segurança',
      question: 'Os meus dados estão seguros?',
      answer: 'A segurança é a nossa prioridade máxima. Utilizamos encriptação de nível bancário (SSL/TLS), os dados são guardados em servidores europeus certificados, fazemos backups diários automáticos e cumprimos rigorosamente o RGPD. Nunca partilhamos dados pessoais com terceiros.'
    },
    {
      category: 'Segurança',
      question: 'Como protegem a minha privacidade?',
      answer: 'Apenas recolhemos dados essenciais para o funcionamento da plataforma. Tem controlo total sobre o que partilha e com quem. Pode consultar, exportar ou eliminar os seus dados a qualquer momento. Não fazemos tracking para publicidade nem vendemos informações.'
    },
    {
      category: 'Segurança',
      question: 'O que acontece se me esquecer da palavra-passe?',
      answer: 'Clique em "Esqueci-me da Palavra-passe" no ecrã de login. Enviamos um email com instruções para criar uma nova. O link é válido por 24 horas por segurança. Se não receber o email, verifique a pasta de spam ou contacte o suporte.'
    },
    {
      category: 'Segurança',
      question: 'Oferecem autenticação em dois fatores?',
      answer: 'Sim! Recomendamos fortemente que ative a autenticação em dois fatores (2FA) nas Definições de Segurança. Pode usar uma app como Google Authenticator ou receber códigos por SMS. Isto adiciona uma camada extra de proteção à sua conta.'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === 'Todos' || faq.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleQuestion = (index: number) => {
    setOpenQuestion(openQuestion === index ? null : index);
  };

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
                Perguntas Frequentes
              </div>
              <h1 className="text-4xl md:text-6xl mb-6">
                Como Podemos Ajudar?
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
                Encontre respostas rápidas para as perguntas mais comuns sobre a plataforma baise.
              </p>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Pesquisar perguntas..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="py-8 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all ${
                    selectedCategory === category.id
                      ? 'text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md'
                  }`}
                  style={selectedCategory === category.id ? { backgroundColor: category.color } : {}}
                >
                  <category.icon size={18} />
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              {filteredFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <HelpCircle size={48} className="mx-auto mb-4 text-gray-400" />
                  <h3 className="text-2xl mb-2 text-gray-900 dark:text-white">
                    Nenhuma pergunta encontrada
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Tente pesquisar com outros termos ou contacte-nos diretamente.
                  </p>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="mt-6 px-6 py-3 rounded-lg text-white transition-all hover:shadow-lg"
                    style={{ backgroundColor: '#0E9CD0' }}
                  >
                    Contactar Suporte
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredFaqs.map((faq, index) => {
                    const categoryInfo = categories.find(c => c.id === faq.category);
                    return (
                      <div
                        key={index}
                        className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden transition-all hover:shadow-lg"
                      >
                        <button
                          onClick={() => toggleQuestion(index)}
                          className="w-full px-6 py-5 flex items-center justify-between text-left transition-colors hover:bg-gray-50 dark:hover:bg-gray-800"
                        >
                          <div className="flex items-center gap-4 flex-1">
                            {categoryInfo && (
                              <div
                                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                                style={{ backgroundColor: `${categoryInfo.color}20` }}
                              >
                                <categoryInfo.icon size={20} style={{ color: categoryInfo.color }} />
                              </div>
                            )}
                            <div className="flex-1">
                              <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                                {faq.category}
                              </div>
                              <h3 className="text-lg text-gray-900 dark:text-white">
                                {faq.question}
                              </h3>
                            </div>
                          </div>
                          <ChevronDown
                            size={24}
                            className={`text-gray-400 transition-transform flex-shrink-0 ml-4 ${
                              openQuestion === index ? 'transform rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        {openQuestion === index && (
                          <div className="px-6 pb-5 border-t border-gray-200 dark:border-gray-800">
                            <p className="pt-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 text-center shadow-lg">
                <HelpCircle size={48} className="mx-auto mb-6" style={{ color: '#0E9CD0' }} />
                <h2 className="text-3xl mb-4" style={{ color: '#011F3D' }}>
                  Ainda Tem Dúvidas?
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                  A nossa equipa de suporte está pronta para ajudar. Entre em contacto connosco!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-8 py-4 rounded-lg text-white transition-all hover:shadow-xl"
                    style={{ backgroundColor: '#0E9CD0' }}
                  >
                    Contactar Suporte
                  </button>
                  <button
                    onClick={() => onNavigate('blog')}
                    className="px-8 py-4 rounded-lg border-2 transition-all hover:shadow-lg"
                    style={{ borderColor: '#0E9CD0', color: '#0E9CD0' }}
                  >
                    Ver Tutoriais
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Links */}
        <section className="py-20 bg-white dark:bg-gray-950">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl text-center mb-12" style={{ color: '#011F3D' }}>
              Links Úteis
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              <button
                onClick={() => onNavigate('about')}
                className="p-6 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-[#0E9CD0] transition-all text-left group"
              >
                <BookOpen size={32} className="mb-4 text-[#0E9CD0]" />
                <h3 className="text-xl mb-2 text-gray-900 dark:text-white group-hover:text-[#0E9CD0] transition-colors">
                  Documentação
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Guias completos sobre todas as funcionalidades
                </p>
              </button>

              <button
                onClick={() => onNavigate('blog')}
                className="p-6 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-[#0A7CB6] transition-all text-left group"
              >
                <Users size={32} className="mb-4 text-[#0A7CB6]" />
                <h3 className="text-xl mb-2 text-gray-900 dark:text-white group-hover:text-[#0A7CB6] transition-colors">
                  Comunidade
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Junte-se à comunidade de utilizadores
                </p>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="p-6 rounded-xl border-2 border-gray-200 dark:border-gray-800 hover:border-[#094A78] transition-all text-left group"
              >
                <HelpCircle size={32} className="mb-4 text-[#094A78]" />
                <h3 className="text-xl mb-2 text-gray-900 dark:text-white group-hover:text-[#094A78] transition-colors">
                  Suporte Técnico
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Ajuda personalizada da nossa equipa
                </p>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
