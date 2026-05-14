import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageCircle, 
  ChevronRight, 
  Star, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  MapPin, 
  Menu, 
  X,
  Heart,
  Camera,
  Stethoscope,
  Smile,
  Diamond,
  Palette,
  Microscope,
  Leaf,
  Flower2,
  Syringe,
  Target,
  ClipboardCheck,
  UserCheck,
  Video
} from 'lucide-react';

// --- Animação de Scroll Reveal ---
const Reveal = ({ children, width = "w-full", delay = 0 }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`${width} transition-all duration-1000 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Components ---
const Instagram = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`lucide lucide-instagram ${className}`}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);


const Button = ({ children, variant = 'primary', className = '', onClick }) => {
  const baseStyles = "px-8 py-4 rounded-full font-medium transition-all duration-500 flex items-center justify-center gap-2 transform hover:-translate-y-1 active:scale-95";
  const variants = {
    primary: "bg-[#1a2744] text-white hover:bg-[#0f1a33] shadow-lg shadow-navy/20",
    secondary: "bg-transparent text-[#1a2744] border-2 border-[#1a2744] hover:bg-[#1a2744] hover:text-white",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#20bb5a] shadow-lg shadow-green-500/30"
  };
  
  return (
    <button onClick={onClick} className={`${baseStyles} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
};

const SectionLabel = ({ children }) => (
  <span className="block text-[11px] font-medium tracking-[3px] uppercase text-[#4a6fa5] mb-4">
    {children}
  </span>
);

const SectionHeading = ({ title, subtitle, centered = true, light = false }) => (
  <Reveal delay={200}>
    <div className={`mb-12 ${centered ? 'text-center' : 'text-left'}`}>
      <SectionLabel>{subtitle}</SectionLabel>
      <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif leading-tight ${light ? 'text-white' : 'text-[#1a2744]'}`}>
        {title}
      </h2>
      <div className={`h-[1px] w-20 bg-[#c8a97e] mt-6 ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  </Reveal>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Links de Media do Imgur
  const videoUrl = "https://i.imgur.com/CSq7Auy.mp4";
  const professionalPhoto = "https://i.imgur.com/J9KyOek.jpg";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1a2744] font-sans selection:bg-[#1a2744] selection:text-white overflow-x-hidden">
      
      {/* Navbar */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-white/95 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex flex-col cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <span className="font-serif text-xl tracking-tight text-[#1a2744] transition-colors group-hover:text-[#4a6fa5]">Dra. Ana Paula Molina</span>
            <span className="text-[10px] tracking-[2.5px] font-medium text-[#4a6fa5] uppercase">Odontologia Estética</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['sobre', 'tratamentos', 'resultados', 'depoimentos'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item)} 
                className="text-[11px] font-bold hover:text-[#4a6fa5] transition-colors uppercase tracking-widest relative group overflow-hidden"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#c8a97e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </button>
            ))}
            <Button variant="primary" className="py-2.5 px-6 text-[13px]" onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig', '_blank')}>
              Agendar
            </Button>
          </div>

          <button className="md:hidden text-[#1a2744]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Overlay */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-white shadow-2xl py-10 flex flex-col items-center gap-8 animate-in fade-in slide-in-from-top-4">
            <button onClick={() => scrollTo('sobre')} className="text-lg font-medium">Sobre</button>
            <button onClick={() => scrollTo('tratamentos')} className="text-lg font-medium">Tratamentos</button>
            <button onClick={() => scrollTo('resultados')} className="text-lg font-medium">Resultados</button>
            <Button variant="whatsapp" onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig', '_blank')}>
              Agendar pelo WhatsApp
            </Button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20 bg-[#f8f9fc] overflow-hidden">
        <div className="absolute -top-24 -right-24 w-[600px] h-[600px] bg-gradient-to-br from-[#dce8f5] to-[#eef4fb] rounded-full opacity-60 blur-3xl animate-float"></div>
        <div className="absolute top-1/2 -left-24 w-96 h-96 bg-gradient-to-tr from-[#dce8f5] to-transparent rounded-full opacity-30 blur-3xl animate-float-delayed"></div>
        
        <div className="container mx-auto px-6 relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Reveal delay={100}>
                <div className="inline-flex items-center gap-2 bg-white border border-[#dce8f5] px-4 py-2 rounded-full shadow-sm mb-8 hover:shadow-md transition-shadow cursor-default">
                  <div className="w-1.5 h-1.5 bg-[#c8a97e] rounded-full animate-pulse"></div>
                  <span className="text-[11px] font-medium tracking-[2px] uppercase text-[#4a6fa5]">Odontologia Estética Premium</span>
                </div>
              </Reveal>
              
              <Reveal delay={300}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-[#1a2744] leading-[1.1] mb-8">
                  Transforme seu sorriso com <em className="italic font-normal text-[#4a6fa5]">estética, cuidado</em> e precisão
                </h1>
              </Reveal>
              
              <Reveal delay={500}>
                <p className="text-lg text-[#4a5568] mb-12 max-w-lg leading-relaxed font-light">
                  A Dra. Ana Paula Molina une tecnologia de ponta, anos de experiência e um olhar estético refinado para entregar sorrisos naturais e harmónicos.
                </p>
              </Reveal>
              
              <Reveal delay={700}>
                <div className="flex flex-col sm:flex-row gap-4 mb-16">
                  <Button variant="whatsapp" className="px-10" onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig', '_blank')}>
                    <MessageCircle size={20} className="animate-pulse" /> Agendar avaliação
                  </Button>
                  <Button variant="secondary" onClick={() => scrollTo('tratamentos')}>
                    Conhecer tratamentos ↓
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={900}>
                <div className="flex flex-wrap sm:flex-nowrap gap-4 sm:gap-10 items-center justify-center sm:justify-start">
                  {[
                    { val: "500+", label: "Sorrisos transformados" },
                    { val: "10+", label: "Anos de experiência" },
                    { val: "5★", label: "Avaliação Pacientes" }
                  ].map((stat, i) => (
                    <React.Fragment key={i}>
                      <div className="text-center sm:text-left">
                        <div className="text-3xl sm:text-4xl font-serif text-[#1a2744] hover:text-[#c8a97e] transition-colors">{stat.val}</div>
                        <div className="text-[9px] sm:text-[11px] text-[#8a9ab5] uppercase tracking-wider mt-1">{stat.label}</div>
                      </div>
                      {i < 2 && <div className="hidden sm:block w-[1px] h-10 bg-[#dce8f5]"></div>}
                    </React.Fragment>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="relative">
              <Reveal delay={400}>
                <div className="absolute -top-6 -right-6 w-32 h-40 bg-[#1a2744] rounded-3xl -z-10 opacity-10 animate-pulse"></div>
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white bg-[#1a2744] group">
                  <video 
                    src={videoUrl}
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-[3000ms]"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744]/40 to-transparent pointer-events-none"></div>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-10 text-center pointer-events-none">
                     <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center mb-4 backdrop-blur-sm group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                        <Video size={24} className="opacity-80" />
                     </div>
                     <p className="font-serif text-xl">Nossa Estrutura</p>
                     <p className="text-[10px] opacity-60 mt-2 uppercase tracking-[3px]">Aesthetic Experience</p>
                  </div>
                </div>
                
                <div className="absolute -bottom-6 left-0 sm:-left-8 bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-[#dce8f5] flex items-center gap-3 sm:gap-4 min-w-[200px] sm:min-w-[220px] animate-float">
                  <div className="w-12 h-12 bg-[#eef4fb] rounded-full flex items-center justify-center text-[#1a2744]">
                     <Smile size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1a2744]">Especialista Estética</p>
                    <p className="text-[11px] text-[#8a9ab5]">Resultados Naturais</p>
                  </div>
                </div>

                <div className="absolute -top-6 right-0 sm:-right-6 bg-[#1a2744] text-white p-3 sm:p-4 rounded-2xl shadow-xl text-center animate-float-delayed">
                  <p className="font-serif text-2xl leading-none">Top</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-70">Estética</p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Authority Section */}
      <section id="sobre" className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <Reveal delay={200}>
              <div className="relative group">
                <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-[#eef4fb] relative shadow-lg">
                  {/* FOTO DA PROFISSIONAL ATUALIZADA */}
                  <img 
                    src={professionalPhoto} 
                    alt="Dra. Ana Paula Molina" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
                  />
                </div>
                <div className="absolute -top-5 right-0 sm:-right-5 w-32 h-32 border-[3px] border-[#dce8f5] rounded-[2.5rem] -z-10 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500"></div>
                <div className="absolute -bottom-5 left-0 sm:-left-5 w-20 h-20 bg-[#1a2744] opacity-10 rounded-2xl -z-10 group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
                
                <div className="absolute bottom-8 right-0 sm:-right-6 bg-white p-4 sm:p-5 rounded-2xl shadow-xl border border-[#dce8f5] hover:shadow-2xl transition-shadow">
                  <p className="text-xs font-bold text-[#1a2744] uppercase tracking-wider">CRO-UF 00000</p>
                  <p className="text-[11px] text-[#8a9ab5]">Odontologia Estética</p>
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading 
                title={<>Dra. Ana Paula <em className="italic font-normal text-[#4a6fa5]">Molina</em></>}
                subtitle="Sobre a especialista"
                centered={false}
              />
              <Reveal delay={400}>
                <p className="text-[#4a5568] leading-relaxed mb-10 font-light text-lg">
                  A Dra. Ana Paula Molina é especialista em Odontologia Estética e Reabilitação Oral, com uma trajetória marcada pelo cuidado humanizado e pela busca por transformar vidas através do sorriso.
                  <br /><br />
                  Natural de Bauru, interior de São Paulo, construiu sua carreira com o propósito de unir excelência técnica, saúde bucal e bem-estar emocional. Em 1998, mudou-se para Salvador em busca do sonho de exercer uma odontologia mais humana, ética e acolhedora.
                  <br /><br />
                  Ao longo da sua trajetória, sempre acreditou que cuidar de um sorriso vai muito além da estética: é também compreender histórias, emoções e a individualidade de cada paciente.
                  <br /><br />
                  Movida pelo interesse no impacto emocional da saúde bucal, ampliou sua formação ao se especializar também em Psicanálise, aprofundando sua compreensão sobre comportamento humano, autoestima e emoções.
                  <br /><br />
                  Essa união entre odontologia estética e olhar humanizado permite que a Dra. Ana Paula Molina ofereça uma experiência completa e personalizada, proporcionando não apenas resultados estéticos naturais, mas também mais confiança, conforto e qualidade de vida para seus pacientes.
                </p>
              </Reveal>

              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                  { icon: Diamond, title: "Atendimento personalizado", desc: "Tratamento planejado exclusivamente" },
                  { icon: Palette, title: "Planejamento estético", desc: "Visão artística e clínica do sorriso" },
                  { icon: Microscope, title: "Tecnologia moderna", desc: "Recursos de ponta no consultório" },
                  { icon: Leaf, title: "Resultados naturais", desc: "Foco em harmonia e beleza inata" }
                ].map((item, idx) => (
                  <Reveal key={idx} delay={500 + (idx * 100)}>
                    <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#f8f9fc] hover:bg-[#eef4fb] transition-all duration-500 group">
                      <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[#1a2744] group-hover:bg-[#1a2744] group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1a2744]">{item.title}</p>
                        <p className="text-[11px] text-[#8a9ab5] leading-tight mt-1">{item.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
              
              <Reveal delay={900}>
                <Button variant="primary" className="w-full sm:w-auto" onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig', '_blank')}>
                   <MessageCircle size={18} /> Conversar por WhatsApp
                </Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Treatments Section */}
      <section id="tratamentos" className="py-32 bg-[#f8f9fc]">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title={<>Tratamentos que <em className="italic font-normal text-[#4a6fa5]">transformam</em></>}
            subtitle="Especialidades"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Diamond, title: "Lentes de Porcelana", desc: "Lâminas de porcelana de alta estética que transformam cor e forma com durabilidade extrema." },
              { icon: ShieldCheck, title: "Lentes de Resina", desc: "Restaurações diretas e ultra-estéticas que corrigem forma e cor com praticidade e beleza." },
              { icon: Sparkles, title: "Clareamento Dental", desc: "Técnicas seguras para devolver o brilho natural dos dentes com mínima sensibilidade." },
              { icon: Flower2, title: "Harmonização Facial", desc: "Tratamentos que equilibram os traços do rosto e realçam sua beleza natural." },
              { icon: Syringe, title: "Botox & Preenchimento", desc: "Aplicação precisa para suavizar linhas e dar volume harmónico aos lábios." },
              { icon: Leaf, title: "Plástica Gengival", desc: "Correção do contorno para equilibrar a exposição dos dentes e moldar o sorriso." },
              { icon: Target, title: "Harmonização do Sorriso", desc: "Planejamento completo que integra estética e funcionalidade personalizada." }
            ].map((item, idx) => (
              <Reveal key={idx} delay={idx * 150}>
                <div className={`group bg-white p-10 rounded-[2rem] shadow-sm border border-transparent hover:border-[#dce8f5] hover:shadow-2xl transition-all duration-500 relative overflow-hidden h-full ${idx === 6 ? 'lg:col-start-2' : ''}`}>
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1a2744] to-[#4a6fa5] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-14 h-14 bg-[#eef4fb] rounded-2xl flex items-center justify-center text-[#1a2744] mb-6 group-hover:bg-[#1a2744] group-hover:text-white transition-all duration-500 group-hover:scale-110">
                    <item.icon size={26} />
                  </div>
                  <h3 className="text-xl font-serif mb-4 text-[#1a2744] group-hover:text-[#4a6fa5] transition-colors">{item.title}</h3>
                  <p className="text-sm text-[#4a5568] leading-relaxed font-light mb-6">{item.desc}</p>
                  <button onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig')} className="flex items-center gap-2 text-xs font-bold text-[#4a6fa5] hover:gap-4 transition-all uppercase tracking-widest group/btn">
                    Saber mais <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="resultados" className="py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title={<>Sorrisos que <em className="italic font-normal text-[#4a6fa5]">falam por si</em></>}
            subtitle="Resultados Reais"
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Facetas de Resina", sub: "Transformação completa", img: "/resultados/Snapinta.App_519571902_18140699026407077_8688393892480062735_n.jpg" },
              { title: "Facetas de Resina", sub: "Harmonização do sorriso", img: "/resultados/Snapinta.App_526666488_18142129792407077_1782454279563780022_n.jpg" },
              { title: "Facetas de Resina", sub: "Contorno perfeito", img: "/resultados/Snapinta.App_658330082_18168113791407077_8550875699723768380_n.jpg" }
            ].map((item, idx) => (
              <Reveal key={idx} delay={idx * 200}>
                <div className="group rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-700 bg-white">
                  <div className="relative aspect-[4/3] bg-[#f8f9fc] overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a2744]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <div className="p-6 bg-white transform group-hover:bg-[#f8f9fc] transition-colors">
                    <p className="text-sm font-bold text-[#1a2744] group-hover:text-[#4a6fa5] transition-colors">{item.title}</p>
                    <p className="text-xs text-[#8a9ab5] uppercase tracking-wider mt-1">{item.sub}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={800}>
            <div className="mt-12 flex items-center justify-center gap-4">
              <div className="h-[1px] w-12 bg-[#dce8f5] animate-grow"></div>
              <p className="text-[11px] text-[#8a9ab5] italic uppercase tracking-widest text-center">
                Resultados variam conforme o paciente e indicação clínica individual.
              </p>
              <div className="h-[1px] w-12 bg-[#dce8f5] animate-grow"></div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Consultório Video Section (Using Imgur Video) */}
      <section id="consultorio" className="py-32 bg-[#f8f9fc]">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
             <Reveal delay={200}>
                <div className="relative rounded-[3rem] overflow-hidden shadow-2xl aspect-video bg-[#1a2744] group">
                   <video 
                      src={videoUrl}
                      autoPlay 
                      loop 
                      muted 
                      playsInline 
                      className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-[5000ms]"
                    />
                    <div className="absolute inset-0 bg-navy/20 group-hover:bg-transparent transition-colors"></div>
                </div>
             </Reveal>
             <div>
                <SectionLabel>Nosso ambiente</SectionLabel>
                <h2 className="text-4xl font-serif text-[#1a2744] mb-6">Um consultório à altura do seu <em className="italic font-normal text-[#4a6fa5]">cuidado</em></h2>
                <p className="text-[#4a5568] text-lg font-light leading-relaxed mb-8">
                  Cada detalhe do nosso espaço foi pensado para que você se sinta confortável e segura. Da recepção à sala clínica, o ambiente transmite calma e sofisticação.
                </p>
                <div className="space-y-4">
                  {[
                    "Equipamentos de última geração",
                    "Ambiente climatizado e planejado",
                    "Protocolos rigorosos de biossegurança",
                    "Atendimento exclusivo e com hora marcada"
                  ].map((text, i) => (
                    <Reveal key={i} delay={400 + (i * 100)}>
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-[#c8a97e] rounded-full"></div>
                        <span className="text-sm font-medium text-[#4a5568]">{text}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-32 bg-[#1a2744] relative overflow-hidden">
        <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] bg-white opacity-[0.03] rounded-full blur-3xl animate-float"></div>
        <div className="container mx-auto px-6 relative z-10">
          <SectionHeading 
            title={<>O que você ganha com um <em className="italic font-normal text-[#7a9fc4]">sorriso transformado</em></>}
            subtitle="Por que escolher"
            light={true}
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">
            {[
              { icon: Smile, title: "Sorriso mais harmónico", desc: "Equilibrado e belo — planejado especialmente para o seu rosto e personalidade." },
              { icon: UserCheck, title: "Mais confiança ao sorrir", desc: "Sorrir sem se esconder transforma sua autoestima profundamente." },
              { icon: ClipboardCheck, title: "Planejamento seguro", desc: "Cada etapa planejada com rigor técnico e transparência total." },
              { icon: Leaf, title: "Resultado natural", desc: "Dentes que parecem ser naturalmente seus — sem exageros." },
              { icon: Heart, title: "Atendimento acolhedor", desc: "Ambiente tranquilo e uma dentista que ouve você antes de agir." },
              { icon: Stethoscope, title: "Estética aliada à saúde", desc: "Beleza que não compromete — saúde bucal como prioridade." }
            ].map((item, idx) => (
              <Reveal key={idx} delay={idx * 150}>
                <div className="p-8 border border-white/10 rounded-[2rem] bg-white/5 hover:bg-white/10 transition-all group h-full">
                  <div className="text-[40px] font-serif text-white opacity-10 mb-2 leading-none group-hover:opacity-20 transition-opacity">0{idx+1}</div>
                  <div className="w-12 h-12 bg-[#4a6fa5]/30 rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                    <item.icon size={24} />
                  </div>
                  <h3 className="text-xl font-serif text-white mb-4 group-hover:text-[#7a9fc4] transition-colors">{item.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed font-light">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="depoimentos" className="py-32 bg-[#faf9f7]">
        <div className="container mx-auto px-6">
          <SectionHeading 
            title={<>O que nossas <em className="italic font-normal text-[#4a6fa5]">pacientes dizem</em></>}
            subtitle="Depoimentos"
          />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Maria Fernanda S.", area: "Lentes de Porcelana", initial: "M", text: "A Dra. Ana Paula me deu o sorriso que sempre sonhei. O atendimento é impecável, ela explica tudo com muita paciência e o resultado ficou absolutamente natural." },
              { name: "Carolina R.", area: "Clareamento + Resinas", initial: "C", text: "Fiz clareamento e facetas em resina e fiquei completamente apaixonada. O ambiente é lindo e acolhedor. Minha autoestima subiu 100%!" },
              { name: "Juliana M.", area: "Harmonização Facial", initial: "J", text: "Tinha muito medo de dentista e a Dra. Ana me deixou super tranquila. O resultado da harmonização superou todas as minhas expectativas." }
            ].map((depo, idx) => (
              <Reveal key={idx} delay={idx * 200}>
                <div className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 border border-[#f0f0f0] flex flex-col h-full group">
                  <div className="text-5xl font-serif text-[#dce8f5] h-8 leading-none select-none group-hover:text-[#c8a97e] transition-colors duration-500">"</div>
                  <div className="flex gap-1 mb-6 mt-4">
                    {[...Array(5)].map((_, i) => <Star key={i} size={14} className="fill-[#f4b942] text-[#f4b942]" />)}
                  </div>
                  <p className="text-sm text-[#4a5568] italic leading-relaxed mb-10 flex-grow font-light">
                    {depo.text}
                  </p>
                  <div className="h-[2px] w-10 bg-gradient-to-r from-[#1a2744] to-[#4a6fa5] mb-6 group-hover:w-full transition-all duration-700"></div>
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#dce8f5] to-[#4a6fa5] flex items-center justify-center text-white font-serif text-lg shadow-inner">{depo.initial}</div>
                    <div>
                      <p className="text-sm font-bold text-[#1a2744]">{depo.name}</p>
                      <p className="text-[11px] text-[#8a9ab5] uppercase tracking-wider">{depo.area}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-[#f8f9fc] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,var(--blue-pale)_0%,transparent_70%)] opacity-30 animate-pulse"></div>
        <div className="container mx-auto px-6 relative z-10 max-w-3xl">
          <Reveal>
            <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-[#1a2744] mx-auto mb-10 animate-bounce-slow">
              <Smile size={32} />
            </div>
            <h2 className="text-4xl sm:text-5xl font-serif text-[#1a2744] mb-8 leading-tight">
              Pronta para cuidar do <em className="italic font-normal text-[#4a6fa5]">seu sorriso?</em>
            </h2>
            <p className="text-[#4a5568] text-lg mb-12 font-light leading-relaxed">
              Dê o primeiro passo em direção ao sorriso que você sempre quis. Agende sua avaliação e descubra o tratamento ideal para você — com cuidado e segurança.
            </p>
            
            <Button variant="whatsapp" className="mx-auto text-lg py-5 px-12 group" onClick={() => window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig', '_blank')}>
              <MessageCircle size={24} className="group-hover:scale-125 transition-transform" /> Agendar minha avaliação
            </Button>
          </Reveal>
          
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mt-16 text-[#8a9ab5]">
            {["Atendimento humanizado", "Estética natural", "Segurança e cuidado", "Resultado personalizado"].map((trust, idx) => (
              <Reveal key={idx} delay={500 + (idx * 150)}>
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-widest group">
                  <div className="w-5 h-5 rounded-full bg-[#dce8f5] text-[#4a6fa5] flex items-center justify-center text-[10px] group-hover:bg-[#1a2744] group-hover:text-white transition-colors duration-500">✓</div>
                  {trust}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0f1a33] text-white/70 py-20 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex flex-col mb-8">
                <span className="font-serif text-2xl text-white tracking-tight">Dra. Ana Paula Molina</span>
                <span className="text-[10px] tracking-[2px] text-white/30 uppercase mt-1">Odontologia Estética</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed mb-10">
                Especialista em sorrisos harmónicos e naturais, unindo tecnologia, estética e cuidado personalizado em cada tratamento.
              </p>
              <div className="flex gap-3">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#4a6fa5] hover:text-white transition-all"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-all"><MessageCircle size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-white/20 mb-8">Tratamentos</h4>
              <ul className="text-sm flex flex-col gap-4 text-white/50">
                {["Lentes de Porcelana", "Lentes de Resina", "Clareamento Dental", "Harmonização Facial", "Botox & Preenchimento"].map((item) => (
                  <li key={item} className="hover:text-[#7a9fc4] cursor-pointer transition-colors w-fit">{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-white/20 mb-8">Navegação</h4>
              <ul className="text-sm flex flex-col gap-4 text-white/50">
                {['Sobre', 'Resultados', 'Depoimentos', 'Consultório', 'Agendar'].map((item) => (
                  <li key={item} onClick={() => item === 'Agendar' ? window.open('https://api.whatsapp.com/send/?phone=71992343137&text&type=phone_number&app_absent=0&utm_source=ig') : scrollTo(item.toLowerCase())} className="hover:text-white cursor-pointer transition-colors w-fit">{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-[2px] text-white/20 mb-8">Contato</h4>
              <ul className="text-sm flex flex-col gap-6 text-white/50">
                <li className="flex gap-3 items-start hover:text-white transition-colors duration-300 group cursor-default">
                  <MapPin size={18} className="text-[#4a6fa5] shrink-0 group-hover:scale-125 transition-transform" /> 
                  <span>Rua Exemplo, 000 — Sala 00<br />Bairro Nobre, Cidade — UF</span>
                </li>
                <li className="flex gap-3 items-start hover:text-white transition-colors duration-300 group cursor-default">
                  <MessageCircle size={18} className="text-[#4a6fa5] shrink-0 group-hover:scale-125 transition-transform" /> 
                  <span>(00) 00000-0000<br />WhatsApp Disponível</span>
                </li>
                <li className="flex gap-3 items-start hover:text-white transition-colors duration-300 group cursor-default">
                  <Instagram size={18} className="text-[#4a6fa5] shrink-0 group-hover:scale-125 transition-transform" /> 
                  <span>@draanamolinaodonto</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[11px] text-white/20 uppercase tracking-widest">© 2025 Dra. Ana Paula Molina. Todos os direitos reservados.</p>
            <p className="text-[10px] text-white/10 max-w-md text-center md:text-right leading-relaxed uppercase tracking-wider">
              CRO-XX 00000 · Profissional registrada no CRO. Imagens ilustrativas. Resultados podem variar conforme cada paciente.
            </p>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
        
        body {
          font-family: 'DM Sans', sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        
        .font-serif {
          font-family: 'Cormorant Garamond', serif;
        }

        .animate-float {
          animation: float 12s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float 15s ease-in-out infinite;
          animation-delay: -5s;
        }

        .animate-bounce-slow {
          animation: bounce 4s infinite;
        }

        .animate-grow {
          animation: grow 3s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(15px, -30px) rotate(2deg); }
          66% { transform: translate(-10px, -15px) rotate(-1deg); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }

        @keyframes grow {
          0%, 100% { width: 3rem; opacity: 0.3; }
          50% { width: 6rem; opacity: 1; }
        }

        html {
          scroll-behavior: smooth;
        }

        .transition-all {
          will-change: transform, opacity;
        }
      ` }} />
    </div>
  );
}
