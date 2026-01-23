import React from 'react';
import { TrendingUp, Award, MapPin } from 'lucide-react';

const Oportunidades = () => {
  const universidades = [
  {
    id: 1,
    nome: "UNESP – Botucatu",
    vagas: [
    { ano: "2026", quantidade: 6 },
    { ano: "2024", quantidade: 2 },
    { ano: "2023", quantidade: 1 },
    { ano: "2020", quantidade: 1 }],

    destaque: null
  },
  {
    id: 2,
    nome: "UNICAMP – Campinas",
    vagas: [
    { ano: "2026", quantidade: 3 },
    { ano: "2025", quantidade: 2 },
    { ano: "2024", quantidade: 1 },
    { ano: "2023", quantidade: 3 },
    { ano: "2022", quantidade: 2 },
    { ano: "2021", quantidade: 2 },
    { ano: "2020", quantidade: 1 }],

    destaque: "Abriu em diversos anos consecutivos"
  },
  {
    id: 3,
    nome: "USP – Bauru",
    vagas: [
    { ano: "2025", quantidade: 14 },
    { ano: "2024", quantidade: 7 },
    { ano: "2022", quantidade: 1 },
    { ano: "2021", quantidade: 1 }],

    destaque: null
  },
  {
    id: 4,
    nome: "FAMERP – São José do Rio Preto",
    vagas: [
    { ano: "2026", quantidade: 3 },
    { ano: "2022", quantidade: 4 },
    { ano: "2020", quantidade: 1 }],

    destaque: null
  },
  {
    id: 5,
    nome: "FAMEMA – Marília",
    vagas: [
    { ano: "2025", quantidade: 8 },
    { ano: "2023", quantidade: 2 },
    { ano: "2021", quantidade: 11 }],

    destaque: "Quando abre, abre grande"
  },
  {
    id: 6,
    nome: "USP – Ribeirão Preto",
    vagas: [
    { ano: "2025", quantidade: 2 }],

    destaque: null
  },
  {
    id: 7,
    nome: "UFU – Uberlândia",
    vagas: [
    { ano: "2025", quantidade: 14 },
    { ano: "2023", quantidade: 11 },
    { ano: "2022", quantidade: 4 },
    { ano: "2021", quantidade: 3 },
    { ano: "2020", quantidade: 4 }],

    destaque: "A campeã em vagas"
  },
  {
    id: 8,
    nome: "UFPR – Curitiba",
    vagas: [
    { ano: "2026", quantidade: 4 }],

    destaque: null
  },
  {
    id: 9,
    nome: "UNIFAL – Alfenas",
    vagas: [
    { ano: "2026", quantidade: 2 },
    { ano: "2025", quantidade: 6 },
    { ano: "2024", quantidade: 8 },
    { ano: "2023", quantidade: 8 }],

    destaque: "Crescimento constante"
  }];


  return (
    <section className="py-20 !bg-[#FFFFFF]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#D4A017]/10 border border-[#D4A017]/30 text-[#D4A017] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Oportunidades Reais</span>
          </div>
          <h2 className="lg:text-5xl !font-bold !text-4xl mb-4 !text-[#0A1A40]">
            Vagas Abertas Recentemente
          </h2>
          <p className="max-w-2xl !text-lg mx-auto !text-[#0A1A40]">
            Veja quantas vagas foram liberadas nas melhores universidades
          </p>
        </div>

        {/* Grid de Universidades */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-12">
          {universidades.map((uni) =>
          <div
            key={uni.id}
            className="backdrop-blur-sm border border-white/10 hover:border-[#D4A017]/50 transition-all duration-300 hover:shadow-xl hover:shadow-[#D4A017]/20 p-6 rounded-2xl !bg-[#0A1A40]">

              {/* Header do Card */}
              <div className="flex items-start gap-3 mb-4">
                <div className="flex-shrink-0 w-10 h-10 bg-[#D4A017] rounded-full flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#0A1A40]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {uni.nome}
                  </h3>
                  {uni.destaque &&
                <p className="text-sm text-[#D4A017] italic">
                      {uni.destaque}
                    </p>
                }
                </div>
              </div>

              {/* Vagas por Ano */}
              <div className="space-y-2">
                {uni.vagas.map((vaga, index) =>
              <div
                key={index}
                className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2 border border-white/5">

                    <span className="text-gray-300 text-sm font-medium">
                      {vaga.ano}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[#D4A017] font-bold text-lg">
                        {vaga.quantidade}
                      </span>
                      <span className="text-gray-400 text-xs">
                        {vaga.quantidade === 1 ? 'vaga' : 'vagas'}
                      </span>
                    </div>
                  </div>
              )}
              </div>
            </div>
          )}
        </div>

        {/* Footer Message */}
        <div className="border border-[#D4A017]/30 max-w-4xl !text-center p-8 mx-auto rounded-2xl !bg-[rgba(212,160,23,0.8)]">
          <Award className="w-12 h-12 text-[#D4A017] mx-auto mb-4" />
          <p className="text-xl text-white font-semibold mb-2">
            E essas são apenas algumas das mais de 200 universidades
          </p>
          <p className="!text-lg !text-[#FFFFFF]">
            que oferecem transferência externa para Medicina
          </p>
        </div>
      </div>
    </section>);

};

export default Oportunidades;