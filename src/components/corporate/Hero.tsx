import { ArrowRight, Play, X } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export function Hero() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden" style={{ backgroundColor: '#011F3D' }}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="relative z-10 text-white">
            <div className="inline-block px-4 py-2 rounded-full mb-6" style={{ backgroundColor: '#0E9CD0' }}>
              <span>O Futuro da Gestão Académica em Portugal</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl mb-6">
              A Plataforma Que Vai Revolucionar as Faculdades Portuguesas
            </h1>
            
            <p className="text-xl text-gray-300 mb-8 max-w-lg">
              Um projeto académico com uma missão ambiciosa: estar presente em todas as faculdades portuguesas até 2030. Desenvolvemos a solução que os estudantes e docentes sempre desejaram.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-lg text-white flex items-center justify-center gap-2 transition-all hover:shadow-xl" style={{ backgroundColor: '#0E9CD0' }}>
                Experimentar a Plataforma
                <ArrowRight size={20} />
              </button>

              <button
                style={{ cursor: 'pointer' }}
                onClick={() => setIsVideoOpen(true)}
                className="px-8 py-4 rounded-lg border-2 border-white text-white flex items-center justify-center gap-2 hover:bg-white hover:text-[#011F3D] transition-all"
              >
                <Play size={20} />
                Apresentação
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
              <div>
                <div className="text-3xl mb-1" style={{ color: '#0E9CD0' }}>2030</div>
                <div className="text-sm text-gray-400">Meta Nacional</div>
              </div>
              <div>
                <div className="text-3xl mb-1" style={{ color: '#0E9CD0' }}>100%</div>
                <div className="text-sm text-gray-400">Faculdades PT</div>
              </div>
              <div>
                <div className="text-3xl mb-1" style={{ color: '#0E9CD0' }}>Open</div>
                <div className="text-sm text-gray-400">Source Ready</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758270704524-596810e891b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwc3R1ZGVudHMlMjBsZWFybmluZ3xlbnwxfHx8fDE3NjMwOTkxMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Estudantes universitários"
                className="w-full h-[400px] md:h-[600px] object-cover"
              />
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white dark:bg-gray-900 rounded-xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#0E9CD0' }}>
                    <span className="text-white text-xl">🚀</span>
                  </div>
                  <div>
                    <div className="text-gray-900 dark:text-white mb-1">Projeto Académico Inovador</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">Construído por estudantes, para estudantes</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#0E9CD0' }} />
            <div className="absolute -bottom-4 -left-4 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ backgroundColor: '#0959A6' }} />
          </div>
        </div>
      </div>
    </section>

    {/* Video Popup Modal */}
    {isVideoOpen && (
      <div style={{ position: 'absolute', background: 'rgba(0, 0, 0, .5)' }} className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={() => setIsVideoOpen(false)}>
        <div className="bg-black rounded-2xl overflow-hidden max-w-4xl w-full relative" onClick={(e) => e.stopPropagation()}>
          {/* Close Button */}
          <button
            onClick={() => setIsVideoOpen(false)}
            className="absolute top-4 right-4 z-10 p-2 bg-white/20 hover:bg-white/30 rounded-full transition-all"
          >
            <X size={24} className="text-white" />
          </button>

          {/* Video Container */}
          <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src="https://www.youtube.com/embed/4whBNK9QAAQ?autoplay=1"
              title="baise - Projeto Académico"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    )}
    </>
  );
}