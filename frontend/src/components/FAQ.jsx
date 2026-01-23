import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';
import { HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      id: 1,
      pergunta: "Quanto custa o curso?",
      resposta: "O investimento é de R$ 1.800,00, que pode ser parcelado em até 4x.",
    },
    {
      id: 2,
      pergunta: "Preciso trancar minha faculdade atual?",
      resposta: "NÃO! Essa é a grande vantagem da transferência. Você continua cursando normalmente sua faculdade atual enquanto se prepara. Não perde tempo, não perde matérias, não perde semestre.",
    },
    {
      id: 3,
      pergunta: "Posso transferir estudando em uma faculdade no exterior?",
      resposta: "Pode sim, muitas faculdades do Brasil aceitam alunos do Paraguai, Bolívia e Argentina.",
    },
    {
      id: 4,
      pergunta: "Quais universidades posso tentar transferência?",
      resposta: "Você pode tentar transferência em mais de 200 universidades públicas e privadas do Brasil, incluindo:\n\n• USP, Unicamp, Unifesp (São Paulo)\n• UFMG, UFJF (Minas Gerais)\n• UFRJ, UFF (Rio de Janeiro)\n• UFPR, UFSC (Sul)\n• E centenas de outras federais e estaduais\n\nNo curso você terá acesso ao banco completo de editais atualizado.",
    },
    {
      id: 5,
      pergunta: "Que matérias são cobradas?",
      resposta: "Geralmente as provas cobram disciplinas do ciclo básico de Medicina que você já está estudando ou já estudou: Anatomia, Fisiologia, Bioquímica, Histologia, Embriologia, Farmacologia, Patologia, entre outras.\n\nCada universidade tem seu próprio edital, mas o conteúdo geralmente é o que você vê nos primeiros semestres.",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#D4A017]/10 text-[#D4A017] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            <span>Perguntas Frequentes</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#0A1A40] mb-4">
            Tudo que você precisa saber antes de começar
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas sobre o processo de transferência em Medicina
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-5 text-left hover:no-underline hover:bg-gray-50 transition-colors duration-300">
                  <div className="flex items-center gap-4 w-full">
                    <div className="flex-shrink-0 w-10 h-10 bg-[#D4A017]/10 rounded-full flex items-center justify-center">
                      <span className="text-[#D4A017] font-bold text-sm">{String(faq.id).padStart(2, '0')}</span>
                    </div>
                    <span className="text-lg font-bold text-[#0A1A40] flex-1 pr-4">
                      {faq.pergunta}
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6 pt-2">
                  <div className="pl-14 text-gray-700 leading-relaxed whitespace-pre-line">
                    {faq.resposta}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Bottom */}
        <div className="text-center mt-16">
          <p className="text-gray-600 mb-4 text-lg">
            Ainda tem dúvidas? Estamos aqui para ajudar!
          </p>
          <button
            onClick={() => window.open('https://wa.me/5517976045242?text=Olá! Tenho uma dúvida sobre a Transferência Academy', '_blank')}
            className="bg-[#D4A017] hover:bg-[#B8900F] text-[#0A1A40] font-bold px-8 py-4 rounded-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-2"
          >
            <HelpCircle className="w-5 h-5" />
            Fale Conosco pelo WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
