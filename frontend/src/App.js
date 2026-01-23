import "@/App.css";
import Header from "./components/Header";
import Hero from "./components/Hero";
import MarqueeBanner from "./components/MarqueeBanner";
import CrossedBanners from "./components/CrossedBanners";
import Sobre from "./components/Sobre";
import ComoFunciona from "./components/ComoFunciona";
import DepoimentosVideos from "./components/DepoimentosVideos";
import Identificacao from "./components/Identificacao";
import Diferenciais from "./components/Diferenciais";
import Oportunidades from "./components/Oportunidades";
import CTA from "./components/CTA";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

const Home = () => {
  const heroMessages = [
    "Conquiste sua vaga em Medicina na universidade dos seus sonhos",
    "Sua aprovação começa aqui - Método comprovado por centenas de alunos",
    "Transforme seu futuro - Prepare-se para a transferência em Medicina",
    "Realize seu sonho de estudar Medicina nas melhores universidades",
    "120+ alunos na Transferência Academy - Junte-se aos vencedores",
  ];

  const ctaMessages1 = [
    "Últimas vagas disponíveis - Garanta a sua agora",
    "Matrículas abertas - Comece sua preparação hoje",
    "Aproveite a oportunidade de realizar seu sonho",
  ];

  const ctaMessages2 = [
    "Investimento que transforma vidas - Sua aprovação vale cada esforço",
    "Método exclusivo e comprovado - Resultados garantidos",
    "Não deixe para depois - Sua vaga em Medicina te espera",
  ];

  return (
    <div id="home">
      <Header />
      <Hero />
      {/* Faixa única dourada entre Hero e Sobre */}
      <div className="-my-8 relative z-20">
        <MarqueeBanner 
          messages={heroMessages}
          bgColor="bg-[#D4A017]"
          textColor="text-[#0A1A40]"
          direction="left"
        />
      </div>
      <Sobre />
      <Identificacao />
      <ComoFunciona />
      <DepoimentosVideos />
      <Diferenciais />
      <Oportunidades />
      {/* Faixas cruzadas entre Diferenciais e CTA */}
      <CrossedBanners 
        messages1={ctaMessages1}
        messages2={ctaMessages2}
      />
      <CTA />
      <FAQ />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Home />
    </div>
  );
}

export default App;
