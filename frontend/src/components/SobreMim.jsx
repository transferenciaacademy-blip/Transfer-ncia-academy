import React from 'react';
import { Award, CheckCircle } from 'lucide-react';

const SobreMim = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#D4A017]/10 text-[#D4A017] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Sobre Mim
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1A40] mb-4">
            Quem está por trás da Transferência Academy
          </h2>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Foto */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] bg-gradient-to-br from-[#0A1A40] to-[#0d2557]">
                {/* Placeholder para foto - substituir com imagem real */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-[#D4A017] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-white text-lg font-semibold">Natan Sakashita</p>
                    <p className="text-gray-300 text-sm">Aprovado FAMERP</p>
                    <p className="text-gray-400 text-xs mt-2">[Adicionar foto aqui]</p>
                  </div>
                </div>
              </div>
              
              {/* Badge decorativo */}
              <div className="absolute -bottom-6 -right-6 bg-[#D4A017] rounded-2xl p-6 shadow-xl">
                <div className="text-center">
                  <div className="text-3xl font-bold text-[#0A1A40]">FAMERP</div>
                  <div className="text-sm text-[#0A1A40] font-semibold">Aprovado</div>
                </div>
              </div>
            </div>

            {/* Texto */}
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-bold text-[#0A1A40]">
                Natan Sakashita
              </h3>
              
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Meu nome é <span className="font-bold text-[#0A1A40]">Natan Sakashita</span> e comecei Medicina em uma faculdade particular, mas sabia que poderia estar em um lugar melhor.
                </p>
                
                <p>
                  Estudei estrategicamente, entendi o sistema de transferência externa e fui aprovado na <span className="font-bold text-[#D4A017]">FAMERP</span> — uma das melhores públicas de Medicina de São Paulo.
                </p>
                
                <p>
                  Criei este curso porque sei exatamente o que funciona, quais matérias priorizar, como montar um cronograma eficiente e quais erros evitar.
                </p>
              </div>

              {/* Destaque */}
              <div className="bg-gradient-to-r from-[#D4A017]/10 to-transparent border-l-4 border-[#D4A017] p-6 rounded-r-lg">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-[#D4A017] flex-shrink-0 mt-1" />
                  <p className="text-xl font-bold text-[#0A1A40]">
                    Não é teoria. É experiência real de quem já passou por isso e conquistou.
                  </p>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => window.open('https://transferenciaacademy.classbuild.com/payments/classpay-asaas/purchase/transferencia-academy', '_blank')}
                className="bg-[#D4A017] hover:bg-[#B8900F] text-[#0A1A40] font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 text-lg"
              >
                Aprenda Comigo Agora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreMim;
