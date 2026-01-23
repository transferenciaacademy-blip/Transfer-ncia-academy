import React from 'react';
import { DollarSign, Heart, MapPin, XCircle } from 'lucide-react';

const Identificacao = () => {
  const situacoes = [
    {
      id: 1,
      icon: DollarSign,
      titulo: "Preso na Particular",
      descricao: "Você passou em uma faculdade particular, mas o peso da mensalidade está sufocando você e sua família. Todo mês é uma angústia.",
    },
    {
      id: 2,
      icon: Heart,
      titulo: "Sonho Incompleto",
      descricao: "Você conquistou Medicina, mas não na universidade que sempre sonhou. Sente que poderia estar em um lugar melhor.",
    },
    {
      id: 3,
      icon: MapPin,
      titulo: "Longe de Casa",
      descricao: "Passou no interior ou em outro estado. A saudade, a distância e os custos estão tornando tudo mais difícil do que deveria ser.",
    },
    {
      id: 4,
      icon: XCircle,
      titulo: "Tentou e Não Conseguiu",
      descricao: "Já tentou fazer transferência sozinho, mas não sabe por onde começar, qual matéria estudar ou como se preparar de verdade.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1A40] mb-4">
            Você Se Identifica com Isso?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Se você disse "sim" para alguma dessas situações, a transferência é para você
          </p>
        </div>

        {/* Grid de Situações */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {situacoes.map((situacao) => {
            const IconComponent = situacao.icon;
            return (
              <div
                key={situacao.id}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 hover:border-[#D4A017]"
              >
                {/* Background decorativo */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4A017]/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#D4A017] to-[#B8900F] rounded-2xl flex items-center justify-center transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Título */}
                  <h3 className="text-2xl font-bold text-[#0A1A40] mb-4">
                    {situacao.titulo}
                  </h3>

                  {/* Descrição */}
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {situacao.descricao}
                  </p>

                  {/* Linha decorativa */}
                  <div className="mt-6 h-1 w-16 bg-gradient-to-r from-[#D4A017] to-transparent rounded-full group-hover:w-32 transition-all duration-300"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Bottom */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-[#0A1A40] to-[#0d2557] rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-white mb-4">
              Se você se identificou, não está sozinho
            </h3>
            <p className="text-xl text-gray-300 mb-6">
              Centenas de alunos já transformaram essa realidade com a Transferência Academy
            </p>
            <button
              onClick={() => window.open('https://transferenciaacademy.classbuild.com/payments/classpay-asaas/purchase/transferencia-academy', '_blank')}
              className="bg-[#D4A017] hover:bg-[#B8900F] text-[#0A1A40] font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 text-lg"
            >
              Comece Sua Transformação Agora
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Identificacao;
