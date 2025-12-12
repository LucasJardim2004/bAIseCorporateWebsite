import { Target, Heart, Lightbulb, Users } from 'lucide-react';

export function About() {
  const values = [
    {
      icon: Target,
      title: 'Missão',
      description: 'Estar em todas as faculdades portuguesas até 2030, eliminando o stress desnecessário da gestão académica.',
      color: '#0E9CD0'
    },
    {
      icon: Heart,
      title: 'Valores',
      description: 'Simplicidade, transparência e obsessão pelo utilizador. Se não ajuda estudantes e docentes, não fazemos.',
      color: '#0A7CB6'
    },
    {
      icon: Lightbulb,
      title: 'Visão',
      description: 'Um mundo onde nenhum estudante perde um prazo e nenhum docente passa horas em tarefas administrativas.',
      color: '#094A78'
    },
    {
      icon: Users,
      title: 'Comunidade',
      description: 'Uma comunidade crescente de early adopters que acreditam na nossa visão e ajudam-nos a melhorar.',
      color: '#0959A6'
    }
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-2 rounded-full mb-4" style={{ backgroundColor: '#0E9CD0', color: 'white' }}>
            A Nossa História
          </div>
          <h2 className="text-4xl md:text-5xl mb-6" style={{ color: '#011F3D' }}>
            Nascemos de Uma Frustração Real
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Somos estudantes de Informática e Gestão de Empresas que vivemos na pele o caos da gestão académica. 
            Decidimos transformar esta frustração num projeto que pode mudar o futuro das universidades 
            portuguesas. Esta é a nossa contribuição para o ensino superior.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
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

        {/* Story Section */}
        <div className="mt-20 bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-lg">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl mb-6" style={{ color: '#011F3D' }}>
                De Estudantes, Para Estudantes
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Tudo começou numa tarde de domingo. Éramos cinco amigos de Engenharia Informática, 
                cada um stressado com prazos diferentes, a perguntar "Quando é que temos de entregar 
                aquele trabalho?" pela milésima vez no grupo de WhatsApp.
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Foi aí que percebemos: o problema não éramos nós. Era o sistema. Informação espalhada 
                por emails, Moodle, grupos de WhatsApp, folhas de papel... Era impossível não perder 
                algo importante.
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                Transformámos isto num projeto académico ambicioso. Queremos provar que é possível 
                criar uma solução melhor. A meta? Estar em todas as faculdades portuguesas até 2030. 
                E estamos a trabalhar todos os dias para tornar esta visão realidade.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-[#0E9CD0] to-[#094A78] rounded-xl p-6 text-white">
                <div className="text-4xl mb-2">2025</div>
                <div className="text-sm opacity-90">Ano de Início</div>
              </div>
              <div className="bg-gradient-to-br from-[#0A7CB6] to-[#0959A6] rounded-xl p-6 text-white">
                <div className="text-4xl mb-2">2030</div>
                <div className="text-sm opacity-90">Meta Nacional</div>
              </div>
              <div className="bg-gradient-to-br from-[#094A78] to-[#011F3D] rounded-xl p-6 text-white">
                <div className="text-4xl mb-2">Beta</div>
                <div className="text-sm opacity-90">Fase Atual</div>
              </div>
              <div className="bg-gradient-to-br from-[#0959A6] to-[#0E9CD0] rounded-xl p-6 text-white">
                <div className="text-4xl mb-2">100%</div>
                <div className="text-sm opacity-90">Faculdades PT</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}