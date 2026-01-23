import React from 'react';
import { Video, FileText, FolderOpen, Calendar, MessageCircle, FileCheck, Target, RefreshCw } from 'lucide-react';

const Diferenciais = () => {
  const diferenciais = [
    {
      id: 1,
      icon: Video,
      titulo: "Mentorias Gravadas",
      descricao: "Assista as aulas estratégicas sobre os segredos da transferência. Como funciona, como estudar, onde focar e como começar.",
    },
    {
      id: 2,
      icon: FileText,
      titulo: "Material Didático Exclusivo",
      descricao: "PDFs, resumos e mapas mentais focados em transferência",
    },
    {
      id: 3,
      icon: FolderOpen,
      titulo: "Banco com Editais",
      descricao: "Acesso a todos os editais e provas anteriores organizados",
    },
    {
      id: 4,
      icon: Calendar,
      titulo: "Cronograma Personalizado",
      descricao: "Aprenda a criar um plano de estudos adaptado à sua rotina e objetivos",
    },
    {
      id: 5,
      icon: MessageCircle,
      titulo: "Suporte Direto",
      descricao: "Tire dúvidas e receba orientação durante toda preparação",
    },
    {
      id: 6,
      icon: FileCheck,
      titulo: "Simulados Reais",
      descricao: "Pratique com questões no formato das provas de transferência",
    },
    {
      id: 7,
      icon: Target,
      titulo: "Estratégias de Prova",
      descricao: "Técnicas específicas para maximizar sua pontuação",
    },
    {
      id: 8,
      icon: RefreshCw,
      titulo: "Atualizações Constantes",
      descricao: "Novos editais e materiais adicionados regularmente",
    },
  ];

  return (
    <section className="py-20 bg-white pb-0 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-[#D4A017]/10 text-[#D4A017] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Nossos Diferenciais
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1A40] mb-4">
            Por que escolher a Transferência Academy?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Oferecemos tudo que você precisa para conquistar sua aprovação
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {diferenciais.map((diferencial, index) => {
            const IconComponent = diferencial.icon;
            return (
              <div
                key={diferencial.id}
                className="group relative"
              >
                {/* Card */}
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 h-full">
                  {/* Icon */}
                  <div className="relative mb-6">
                    <div className="w-20 h-20 bg-[#D4A017] rounded-2xl flex items-center justify-center mx-auto transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-300">
                      <IconComponent className="w-10 h-10 text-white" />
                    </div>
                    {/* Number Badge */}
                    <div className="absolute -top-2 -right-2 w-10 h-10 bg-[#0A1A40] rounded-full flex items-center justify-center border-4 border-white shadow-lg">
                      <span className="text-[#D4A017] font-bold text-sm">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-[#0A1A40] mb-3 text-center">
                    {diferencial.titulo}
                  </h3>
                  <p className="text-gray-600 text-center leading-relaxed text-sm">
                    {diferencial.descricao}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Diferenciais;
