
import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, 
  ChevronDown, 
  ChevronUp, 
  Award, 
  BookOpen, 
  Target, 
  Users, 
  TrendingUp, 
  Clock, 
  Star,
  Presentation,
  ShieldCheck,
  Zap,
  ArrowRight,
  Handshake,
  Heart
} from 'lucide-react';

// --- Constants ---
const PURCHASE_URL = "https://go.usebloo.com.br/cilmso7paf";
const ORIGINAL_PRICE = "49,90";
const DISCOUNT_PRICE = "29,90";

// URLs de imagens profissionais (Unsplash) para garantir que apareçam
const HERO_IMAGE = "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1000"; // Livro/Material Profissional
const AUTHORITY_IMAGE = "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000"; // Homem de negócios sênior (Lopes)

// --- Types ---
interface Chapter {
  id: number;
  title: string;
  description: string;
  bullets: string[];
}

interface FAQItem {
  question: string;
  answer: string;
}

// --- Components ---

const CTAButton: React.FC<{ text: string; className?: string }> = ({ text, className }) => (
  <a 
    href={PURCHASE_URL}
    className={`inline-flex items-center justify-center px-8 py-4 text-lg font-extrabold text-white transition-all transform rounded-full bg-orange-600 hover:bg-orange-700 hover:scale-105 active:scale-95 shadow-xl ${className}`}
  >
    {text}
    <ArrowRight className="ml-2 w-5 h-5" />
  </a>
);

const SectionTitle: React.FC<{ title: string; subtitle?: string; light?: boolean }> = ({ title, subtitle, light }) => (
  <div className="text-center mb-12">
    <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
    {subtitle && <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-blue-100' : 'text-gray-600'}`}>{subtitle}</p>}
    <div className={`h-1.5 w-24 mx-auto mt-4 rounded-full ${light ? 'bg-white' : 'bg-blue-600'}`}></div>
  </div>
);

const ChapterCard: React.FC<{ chapter: Chapter }> = ({ chapter }) => (
  <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:border-blue-300 transition-colors">
    <div className="flex items-center mb-4">
      <div className="bg-blue-100 text-blue-700 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl mr-4 shrink-0">
        {chapter.id}
      </div>
      <h3 className="text-xl font-bold text-gray-800">{chapter.title}</h3>
    </div>
    <p className="text-gray-600 mb-4 font-medium">{chapter.description}</p>
    <ul className="space-y-2">
      {chapter.bullets.map((bullet, i) => (
        <li key={i} className="flex items-start text-sm text-gray-500">
          <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 shrink-0" />
          <span>{bullet}</span>
        </li>
      ))}
    </ul>
  </div>
);

const AccordionItem: React.FC<{ item: FAQItem }> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 last:border-none">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-lg font-semibold text-gray-800">{item.question}</span>
        {isOpen ? <ChevronUp className="text-blue-600" /> : <ChevronDown className="text-gray-400" />}
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}>
        <p className="text-gray-600 leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
};

// --- Sections ---

const Hero = () => (
  <section className="relative pt-20 pb-20 md:pt-32 md:pb-32 overflow-hidden gradient-blue text-white">
    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-7/12 text-center lg:text-left">
          <div className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-wider uppercase bg-orange-500 rounded-full animate-pulse">
            O Plano Mestre das Vendas
          </div>
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6">
            MLV – Método Lopes de Vendas: <span className="text-orange-400 italic">Da Prospecção ao Fechamento</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 mb-8 font-light leading-relaxed">
            Aprenda com mais de 40 anos de experiência em vendas como abordar, conduzir, demonstrar, fechar negócios e desenvolver a mentalidade de um vendedor de alta performance.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {[
              "Pare de depender só de 'jeito' e use um método testado.",
              "Saiba como se comportar na entrevista e abordagem.",
              "Entenda como lidar com diferentes tipos de clientes.",
              "Desenvolva hábitos e disciplina de alta performance."
            ].map((benefit, i) => (
              <div key={i} className="flex items-center space-x-3 text-left bg-blue-900/40 p-3 rounded-lg border border-blue-400/20">
                <ShieldCheck className="w-6 h-6 text-orange-400 shrink-0" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <CTAButton text="Quero Aprender o Método Lopes de Vendas" className="w-full md:w-auto" />
        </div>
        
        <div className="lg:w-5/12 flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <img 
              src={HERO_IMAGE} 
              alt="Método Lopes de Vendas Material" 
              className="relative rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 w-[320px] md:w-[450px] object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-4 -right-4 bg-white text-blue-900 px-6 py-3 rounded-xl shadow-lg font-bold">
              Método Testado ✅
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Authority = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-32 h-32 bg-blue-100 rounded-full z-0 opacity-50"></div>
            <img 
              src={AUTHORITY_IMAGE} 
              alt="Sebastião Nelson Lopes" 
              className="relative z-10 rounded-2xl shadow-xl border-8 border-white object-cover aspect-square grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-2xl shadow-lg z-20">
              <p className="text-4xl font-bold">40+</p>
              <p className="text-sm font-semibold uppercase tracking-widest">Anos de Estrada</p>
            </div>
          </div>
        </div>
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6 text-gray-900 italic">
            "Quem é o Lopes por trás do Método"
          </h2>
          <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
            <p>
              <strong>Sebastião Nelson Lopes</strong> não é apenas um professor; ele é um veterano do campo de batalha das vendas. Com mais de 4 décadas de experiência na área comercial, ele viveu todas as transformações do mercado na pele.
            </p>
            <p>
              Formado em Comunicação Verbal pelo renomado <strong>Instituto Melantônio</strong> (1982), Lopes refinou a arte de falar, persuadir e, acima de tudo, ouvir.
            </p>
            <ul className="grid grid-cols-1 gap-4">
              {[
                "Especialista em recrutamento, seleção e treinamento de elites de vendas.",
                "Especializado em Liderança com foco em 'As Cinco Grandes Regras'.",
                "Realizou mais de 40 cursos, mesas redondas e palestras de alta performance.",
                "Sinônimo de confiança e resultados consistentes no mundo comercial."
              ].map((item, i) => (
                <li key={i} className="flex items-start">
                  <Award className="w-6 h-6 text-blue-600 mr-3 shrink-0" />
                  <span className="font-medium text-gray-800">{item}</span>
                </li>
              ))}
            </ul>
            <p className="italic text-blue-700 font-semibold bg-blue-50 p-4 rounded-xl border-l-4 border-blue-600">
              "Você não está comprando 'mais um curso', mas um atalho baseado em 40 anos de prática real."
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const chapters: Chapter[] = [
  {
    id: 1,
    title: "O Caminho para o Sucesso",
    description: "Tudo começa na base e na mentalidade correta.",
    bullets: ["Sucesso com sacrifício e disciplina", "Desempenho vs Discurso", "Poder dos hábitos", "A luz interna do vendedor"]
  },
  {
    id: 2,
    title: "Comportamento na Entrevista",
    description: "Como controlar a ansiedade e transmitir segurança total.",
    bullets: ["Falar pausadamente", "Controle da pressa", "Leitura de linguagem corporal", "Domínio real do produto"]
  },
  {
    id: 3,
    title: "As Cinco Estrelas da Venda",
    description: "O mapa completo que guia do contato ao fechamento.",
    bullets: ["Abordagem e quebra-gelo", "Apresentação e postura", "Demonstração de solução", "Condução ao fechamento"]
  },
  {
    id: 4,
    title: "Tipos de Clientes e Estratégia",
    description: "Aprenda a identificar e lidar com cada perfil psicológico.",
    bullets: ["O Indeciso vs O Decidido", "Apressado, Falador e Especialista", "Negociador e Simpático", "Adaptação de comunicação"]
  },
  {
    id: 5,
    title: "A Arte da Demonstração",
    description: "Transforme o seu produto em algo irresistível para o cliente.",
    bullets: ["Conhecer o público-alvo", "Ajuste de nível técnico", "Escuta ativa na prática", "Leitura de sinais de compra"]
  },
  {
    id: 6,
    title: "Características e Fechamento",
    description: "Simplifique o complexo e domine o momento do 'sim'.",
    bullets: ["Explicação de produtos intangíveis", "Sondagens abertas e fechadas", "Técnicas de confirmação", "Confirmando o pedido real"]
  },
  {
    id: 7,
    title: "Desenvolvimento Pessoal",
    description: "Venda é de dentro para fora: mãos, cabeça, coração e pés.",
    bullets: ["Otimista vs Pessimista", "Autoconhecimento e disciplina", "Equilíbrio profissional e espiritual", "Planejamento de carreira"]
  }
];

const CourseContent = () => (
  <section className="py-20 bg-gray-50">
    <div className="container mx-auto px-6">
      <SectionTitle 
        title="O Que Você Vai Dominar no MLV" 
        subtitle="Um roteiro completo, sem enrolação, direto ao que traz dinheiro no bolso e profissionalismo na carreira."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {chapters.map((chapter) => (
          <ChapterCard key={chapter.id} chapter={chapter} />
        ))}
        <div className="bg-blue-600 p-8 rounded-2xl shadow-xl flex flex-col justify-center items-center text-center text-white">
          <Zap className="w-16 h-16 mb-4 text-orange-400" />
          <h3 className="text-2xl font-bold mb-4">E muito mais...</h3>
          <p className="mb-8 opacity-90 italic">Toda a sabedoria acumulada por Lopes está condensada para sua aplicação imediata.</p>
          <CTAButton text="Garantir Meu Acesso" className="bg-white text-blue-700 hover:bg-gray-100" />
        </div>
      </div>
    </div>
  </section>
);

const Benefits = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-6">
      <SectionTitle 
        title="Depois do MLV, o que muda na sua rotina?" 
        subtitle="Imagine acordar sabendo exatamente o que fazer, independente do cliente que entrar na sua loja ou empresa."
      />
      <div className="max-w-4xl mx-auto space-y-6">
        {[
          { title: "Fim do Improviso", desc: "Você vai parar de 'se virar como dá' e passará a seguir um roteiro profissional testado por décadas." },
          { title: "Segurança Absoluta", desc: "Nas entrevistas, reuniões e negociações, sua postura transmitirá autoridade e calma." },
          { title: "Camaleão das Vendas", desc: "Identifique o tipo de cliente em segundos e ajuste sua comunicação para converter mais." },
          { title: "Mestre da Demonstração", desc: "Domine como mostrar seu produto e, mais importante, saiba ler os sinais sutis de que o cliente quer comprar." },
          { title: "Mentalidade de Ferro", desc: "Desenvolva a disciplina e o otimismo necessários para manter resultados constantes, mesmo nos dias difíceis." }
        ].map((benefit, i) => (
          <div key={i} className="flex gap-6 p-6 rounded-2xl bg-blue-50 border border-blue-100 hover:shadow-md transition-shadow">
            <div className="bg-blue-600 text-white p-3 rounded-full shrink-0 h-fit">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-gray-700 leading-relaxed">{benefit.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const ForWho = () => (
  <section className="py-20 bg-gray-900 text-white">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/2 p-8 rounded-3xl bg-green-900/20 border border-green-500/30">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <CheckCircle className="text-green-500 mr-3" /> Este método é para você se:
          </h3>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Trabalha com vendas e atende pessoas diretamente (loja, campo, escritório, visitas).
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Quer crescer na carreira comercial sem depender de "talento nato".
            </li>
            <li className="flex items-start">
              <span className="text-green-500 mr-2">•</span>
              Está disposto a mudar hábitos e aplicar um método que funciona.
            </li>
          </ul>
        </div>
        <div className="md:w-1/2 p-8 rounded-3xl bg-red-900/20 border border-red-500/30">
          <h3 className="text-2xl font-bold mb-6 flex items-center">
            <Users className="text-red-500 mr-3" /> NÃO é para você se:
          </h3>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Não está disposto a estudar, praticar e mudar seus comportamentos.
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Busca um "truque mágico" ou hack sem esforço algum.
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Está satisfeito com resultados medíocres e não quer evoluir.
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section className="py-24 bg-white relative overflow-hidden">
    <div className="container mx-auto px-6 relative z-10">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        <div className="md:w-3/5 p-10 md:p-14">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6">
            O que você recebe ao entrar no MLV:
          </h2>
          <ul className="space-y-4 mb-8">
            {[
              "Acesso completo ao conteúdo do MLV (7 Capítulos)",
              "Exercícios práticos para Entrevistas e Abordagens",
              "Ferramentas de reflexão para Desenvolvimento Pessoal",
              "O método completo da Prospecção ao Fechamento"
            ].map((item, i) => (
              <li key={i} className="flex items-center text-gray-700">
                <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="p-4 bg-orange-50 border border-orange-100 rounded-xl text-orange-800 text-sm font-semibold flex items-center">
            <Clock className="w-4 h-4 mr-2" /> Oferta por tempo limitado. O valor pode subir a qualquer momento.
          </div>
        </div>
        <div className="md:w-2/5 gradient-blue p-10 md:p-14 text-white text-center flex flex-col justify-center border-l border-white/10">
          <p className="text-xl mb-2 opacity-80 line-through">De R$ {ORIGINAL_PRICE}</p>
          <p className="text-sm uppercase tracking-widest font-bold mb-2 text-orange-400">Por apenas</p>
          <div className="flex items-center justify-center mb-6">
            <span className="text-2xl font-bold mr-1 italic">R$</span>
            <span className="text-6xl font-black">{DISCOUNT_PRICE}</span>
          </div>
          <CTAButton text="Quero Entrar Agora" className="w-full text-sm" />
          <p className="mt-4 text-xs opacity-70">Pagamento 100% Seguro</p>
        </div>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const items: FAQItem[] = [
    {
      question: "Funciona para quem vende em loja física?",
      answer: "Absolutamente. O método foi forjado no atendimento presencial. Lopes ensina exatamente como lidar com o cliente que entra na sua loja, desde o cumprimento inicial até a entrega do produto."
    },
    {
      question: "E se eu for tímido ou inseguro para falar com clientes?",
      answer: "A timidez é combatida com método. Quando você tem um roteiro e sabe o que falar, a insegurança some. O MLV foca justamente em dar esse 'passo a passo' para que você nunca fique sem palavras."
    },
    {
      question: "O método serve só para sistemas ou para qualquer produto?",
      answer: "Os princípios de vendas do Lopes são universais. Ele usou esses mesmos pilares para vender de tudo, de serviços intangíveis a produtos físicos. Se existe um ser humano do outro lado, o método funciona."
    },
    {
      question: "Não tenho muito tempo, consigo acompanhar?",
      answer: "Sim! O curso é direto ao ponto, estruturado em capítulos claros que você pode consumir no seu ritmo. A aplicação é prática: você aprende hoje e já testa no cliente amanhã."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <SectionTitle title="Perguntas Frequentes" />
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-3xl shadow-sm">
          {items.map((item, i) => (
            <AccordionItem key={i} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 gradient-blue text-white overflow-hidden relative">
    <div className="container mx-auto px-6 text-center relative z-10">
      <div className="max-w-2xl mx-auto">
        <Heart className="w-12 h-12 text-orange-500 mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl font-black mb-6">
          "O verdadeiro vendedor trabalha com mãos, cabeça, coração e pés."
        </h2>
        <p className="text-xl opacity-90 mb-10 leading-relaxed">
          O MLV é o passo que falta para você transformar seu esforço em resultados previsíveis e sua carreira em um legado de sucesso. Tome a decisão que o seu futuro profissional exige hoje.
        </p>
        <CTAButton text="Quero Aprender o Método Lopes de Vendas" className="mb-8" />
        <div className="pt-10 border-t border-white/20 text-sm opacity-60">
          <p>&copy; {new Date().getFullYear()} Método Lopes de Vendas - Todos os direitos reservados.</p>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Sticky Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-blue-900 shadow-lg py-3' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-orange-500 p-1.5 rounded-lg">
              <TrendingUp className="text-white w-6 h-6" />
            </div>
            <span className="text-white font-black text-xl tracking-tighter">MLV <span className="text-orange-400 font-light">Lopes</span></span>
          </div>
          <a 
            href={PURCHASE_URL}
            className={`hidden md:block px-6 py-2 rounded-full font-bold text-sm transition-all ${scrolled ? 'bg-orange-600 text-white' : 'bg-white text-blue-900'}`}
          >
            Matricule-se Agora
          </a>
        </div>
      </header>

      <main>
        <Hero />
        <Authority />
        <CourseContent />
        <Benefits />
        <ForWho />
        <Pricing />
        <FAQ />
      </main>
      
      <Footer />

      {/* Floating Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-50">
        <a 
          href={PURCHASE_URL}
          className="w-full flex items-center justify-center py-4 bg-orange-600 text-white font-black rounded-full shadow-2xl active:scale-95 transition-transform"
        >
          QUERO O MÉTODO AGORA
          <ArrowRight className="ml-2 w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
