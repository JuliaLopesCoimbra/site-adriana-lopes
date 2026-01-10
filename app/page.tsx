import HeroBuffet from "../components/Hero";
import SocialProof from "../components/SocialProof";
import AboutBuffet from "@/components/AboutBuffet";
import ServicesEvents from "@/components/ServicesEvents";
import MenuPackages from "@/components/MenuPackages";
import Differentials from "@/components/Differentials";
import HireProcess from "@/components/HireProcess";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-white text-gray-900">
        <HeroBuffet
          bgSrc="/img/buffet/image1.jpeg"
          primaryHref="https://wa.me/5516992076461?text=Olá,%20quero%20um%20orçamento"
          secondaryHref="#cardapio"
          primaryLabel="Pedir orçamento"
          secondaryLabel="Ver cardápio e pacotes"
        />
        <SocialProof
          eventsLabel="+200 eventos realizados"
          yearsLabel="+20 anos de experiência"
          ratingValue={4.8}
          ratingSource="Google"
          logos={[
            { src: "/logo/vivenda.jpg", alt: "Empresa 1" },
            { src: "/logo/fisioforma.jpg", alt: "Empresa 2" },
            { src: "/logo/larulp.png", alt: "Empresa 3" },
          ]}
          testimonials={[
            {
              quote: "Serviço impecável do início ao fim. Comida deliciosa!",
              author: "Mariana A.",
              role: "Evento corporativo",
            },
            {
              quote: "Superaram todas as minhas expectativas! A apresentação dos pratos estava impecável e o sabor estava divino.",
              author: "Patrícia Silva",
              role: "Casamento",
            },
            {
              quote: "Profissionalismo desde o primeiro contato até o final do evento. A equipe foi super atenciosa e prestativa!",
              author: "Ricardo Oliveira",
              role: "Evento corporativo",
            },
          ]}
        />
        <AboutBuffet />
        <ServicesEvents
          items={[
            {
              title: "Eventos corporativos",
              description:
                "Coffee, almoço executivo e coquetel. Logística sob demanda.",
              videoSrc: "/video/type-events/corporativo.mp4",
            },
            {
              title: "Casamentos",
              description:
                "Buffet completo, ilha de antepastos e equipe treinada.",
              videoSrc: "/video/type-events/casamentos.mp4",
            },
            {
              title: "Aniversários",
              description:
                "Do infantil ao adulto: finger foods, mini porções e jantar.",
              videoSrc: "/video/type-events/aniversarios.mp4",
            },
            {
              title: "Chá de bebê/revelação",
              description: "Cardápios delicados e serviço atento aos detalhes.",
              videoSrc: "/video/type-events/cha-bebe.mp4",
            },
            {
              title: "Coffee break",
              description: "Cafés, salgados e itens frescos.",
              videoSrc: "/video/type-events/coffeebreak.mp4",
            },
            {
              title: "Coquetel",
              description: "Finger foods e mini sobremesas.",
              videoSrc: "/video/type-events/coquetel.mp4",
            },
          ]}
        />
        <MenuPackages />
        <Differentials />
        <HireProcess />
        {/* <FinalCTA /> */}
        <Footer />
      </main>
    </>
  );
}
