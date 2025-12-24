
import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight, 
  TrendingUp, 
  Rocket,
  ShieldCheck,
  Zap,
  Star,
  ChevronDown,
  Menu,
  X,
  Target,
  BarChart,
  Settings,
  Layout,
  Search,
  Cpu,
  BarChart3,
  Settings2,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  Mail,
  Send,
  Globe
} from 'lucide-react';
import { SERVICES, INDUSTRIES, REVIEWS, getIcon } from './constants';
import LogoSlider from './components/LogoSlider';
import StrategyAI from './components/StrategyAI';
import HeroGraphic from './components/HeroGraphic';
import Integrations from './components/Integrations';
import GrowthPartnerGraphic from './components/GrowthPartnerGraphic';
import SuccessStories from './components/SuccessStories';
import Portfolio from './components/Portfolio';
import ConnectivitySection from './components/ConnectivitySection';
import FinalCTAGraphic from './components/FinalCTAGraphic';
import FeaturedService from './components/FeaturedService';
import WhyChooseUs from './components/WhyChooseUs';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const serviceList = [
    {
      title: "Full Website Sprint",
      description: "By streamlining the process and focusing on key milestones, we ensure your website is ready to go live quickly.",
      price: "$2500",
      duration: "2 - 3 Weeks",
      tags: ["Design + Framer Development", "Interactive Elements", "SEO Optimization"],
      icon: Layout,
      category: "Development",
      accent: "#3b82f6",
      span: "lg:col-span-2"
    },
    {
      title: "Search Supremacy",
      description: "Dominate local and global search results with engineered content strategies.",
      price: "$1500",
      duration: "Monthly",
      tags: ["Keyword Dominance", "Backlink Architecture", "Authority Building"],
      icon: Search,
      category: "SEO",
      accent: "#F9A825"
    },
    {
      title: "AI Integration",
      description: "24/7 autonomous systems to handle leads and operations without human friction.",
      price: "$3000",
      duration: "4 Weeks",
      tags: ["Chatbot Deployment", "Workflow Logic", "CRM Sync"],
      icon: Cpu,
      category: "Automation",
      accent: "#10b981"
    },
    {
      title: "Performance Ads",
      description: "ROI-focused campaigns built to scale your revenue through data-backed decisions.",
      price: "$2000",
      duration: "Monthly",
      tags: ["Meta / Google Ads", "Creative Testing", "Conversion Tracking"],
      icon: BarChart3,
      category: "Marketing",
      accent: "#f43f5e"
    },
    {
      title: "Workflow CRM",
      description: "Connect your entire business into one single source of truth.",
      price: "$2500",
      duration: "3 Weeks",
      tags: ["HubSpot Setup", "Sales Pipeline", "Email Automation"],
      icon: Settings2,
      category: "Systems",
      accent: "#8b5cf6"
    }
  ];

  return (
    <div className="min-h-screen selection:bg-[#F9A825] selection:text-white">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 sm:py-6 pointer-events-none">
        <nav className={`
          w-full max-w-7xl h-16 sm:h-20 bg-white rounded-2xl sm:rounded-[1.25rem] 
          flex items-center justify-between px-4 sm:px-6 
          border border-gray-100 shadow-[0_12px_40px_rgba(0,0,0,0.08)] 
          transition-all duration-300 pointer-events-auto
          ${scrolled ? 'translate-y-0 scale-[0.98] sm:scale-100' : 'translate-y-0'}
        `}>
          <div 
            className="flex items-center gap-2 group cursor-pointer" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <div className="bg-[#002B5B] p-1.5 rounded-lg group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-[#002B5B]/20">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col -space-y-1">
              <span className="text-lg font-black tracking-tighter uppercase text-[#F9A825]">Web IT</span>
              <span className="text-[8px] font-black tracking-[0.3em] uppercase text-[#002B5B]/40">Solutions</span>
            </div>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <button onClick={() => scrollTo('services')} className="text-sm font-bold text-gray-900 hover:text-[#F9A825] transition-all">Services</button>
            <button onClick={() => scrollTo('why-us')} className="text-sm font-bold text-gray-900 hover:text-[#F9A825] transition-all">Why Us</button>
            <button onClick={() => scrollTo('portfolio')} className="text-sm font-bold text-gray-900 hover:text-[#F9A825] transition-all">Results</button>
            <button onClick={() => scrollTo('why-choose')} className="text-sm font-bold text-gray-900 hover:text-[#F9A825] transition-all">Market</button>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 rounded-full border border-orange-100 cursor-pointer hover:bg-orange-100 transition-all">
              <Zap className="w-4 h-4 text-[#F9A825] fill-[#F9A825]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#F9A825]">Growth Audit</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button onClick={() => scrollTo('cta')} className="px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-[#002B5B] bg-[#f0f4f8] hover:bg-[#e2e8f0] transition-all">Contact</button>
            <button onClick={() => scrollTo('cta')} className="px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest text-white bg-[#F9A825] hover:bg-[#ffb63a] shadow-lg shadow-[#F9A825]/30 transition-all active:scale-95">Strategy Call</button>
          </div>

          <button className="lg:hidden p-2 text-[#002B5B]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden bg-[#01040a]/95 backdrop-blur-xl pointer-events-auto">
            <div className="flex flex-col items-center justify-center h-full gap-8 p-6">
               <button onClick={() => scrollTo('services')} className="text-2xl font-black text-white">Services</button>
               <button onClick={() => scrollTo('why-us')} className="text-2xl font-black text-white">Why Us</button>
               <button onClick={() => scrollTo('portfolio')} className="text-2xl font-black text-white">Results</button>
               <button onClick={() => scrollTo('why-choose')} className="text-2xl font-black text-white">Market</button>
               <div className="flex flex-col w-full gap-4 mt-8">
                 <button onClick={() => scrollTo('cta')} className="w-full py-5 rounded-2xl bg-[#F9A825] text-white font-black uppercase tracking-[0.2em]">Strategy Call</button>
                 <button onClick={() => setIsMenuOpen(false)} className="w-full py-5 rounded-2xl border border-white/10 text-white font-black uppercase tracking-[0.2em]">Close</button>
               </div>
            </div>
          </div>
        )}
      </header>

      <main className="pt-20">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-[90vh] flex items-center px-4 overflow-hidden pt-12 pb-20 lg:py-0">
          <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-[1.1fr,0.9fr] gap-12 lg:gap-20 items-center">
            <div className="space-y-8 lg:space-y-12 text-center lg:text-left relative">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-[10px] font-black tracking-[0.3em] uppercase text-[#F9A825]">
                <span className="w-2 h-2 rounded-full bg-[#F9A825] animate-ping" />
                Dominating Digital Since 2018
              </div>
              <div className="space-y-6">
                <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black tracking-tighter leading-[0.9] sm:leading-[0.95] animate-in fade-in slide-in-from-bottom-12 duration-1000">
                  Systems <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/40 italic drop-shadow-2xl">That Dominate.</span>
                </h1>
                <p className="text-lg md:text-xl text-white/40 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed tracking-tight">
                  High-performance websites, SEO, AI automation, and marketing infrastructure
                  built for businesses that want <span className="text-white">scale</span> — not excuses.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button onClick={() => scrollTo('cta')} className="group relative w-full sm:w-auto bg-[#F9A825] text-white px-12 py-6 rounded-2xl font-black text-xl transition-all hover:scale-105 active:scale-95 shadow-[0_24px_48px_-12px_rgba(249,168,37,0.4)] hover:bg-[#ffb63a]">
                  Book Strategy Call
                  <ArrowRight className="inline-block ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </button>
                <button onClick={() => scrollTo('services')} className="w-full sm:w-auto px-12 py-6 rounded-2xl font-black text-xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white hover:text-black transition-all">Our Capabilities</button>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-10 pt-8 opacity-40">
                <div className="flex items-center gap-3"><ShieldCheck className="w-5 h-5 text-[#F9A825]" /><span className="text-[10px] font-black uppercase tracking-[0.3em]">Verified Systems</span></div>
                <div className="flex items-center gap-3"><Zap className="w-5 h-5 text-[#F9A825]" /><span className="text-[10px] font-black uppercase tracking-[0.3em]">Rapid Scaling</span></div>
              </div>
            </div>
            <div className="relative"><div className="animate-in fade-in zoom-in duration-1000 delay-300"><HeroGraphic /></div></div>
          </div>
        </section>

        <LogoSlider />
        <SuccessStories />

        {/* SERVICES SECTION */}
        <section id="services" className="py-32 md:py-60 px-4 relative overflow-hidden bg-[#01040a]">
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-32">
              <div className="space-y-8 animate-in fade-in slide-in-from-left-12 duration-1000">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-[10px] font-black uppercase tracking-[0.5em] text-[#3b82f6]">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  Market Domination Suite
                </div>
                <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] text-white">
                  Engineered <br /> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/20 italic">TO WIN.</span>
                </h2>
              </div>
              <p className="text-xl md:text-2xl text-white/40 font-medium max-w-md leading-relaxed lg:pb-4 animate-in fade-in slide-in-from-right-12 duration-1000">
                We don't build "nice" websites. We build revenue infrastructure that turns your competitors into memories.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviceList.map((service, idx) => (
                <FeaturedService 
                  key={idx}
                  title={service.title}
                  description={service.description}
                  price={service.price}
                  duration={service.duration}
                  tags={service.tags}
                  icon={service.icon}
                  category={service.category}
                  accentColor={service.accent}
                  className={`${service.span || ""} animate-in fade-in slide-in-from-bottom-12 duration-1000`}
                />
              ))}

              <div className="relative flex flex-col items-center justify-center p-12 bg-white rounded-[2.5rem] border border-gray-100 text-[#01040a] text-center overflow-hidden group shadow-[0_40px_80px_rgba(255,255,255,0.05)] cursor-pointer hover:scale-[1.02] transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10 space-y-6">
                  <div className="w-16 h-16 bg-[#01040a] rounded-2xl mx-auto flex items-center justify-center text-white mb-4 group-hover:rotate-12 transition-transform">
                    <Rocket className="w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-black tracking-tighter leading-none">CUSTOM<br/>ECOSYSTEM</h3>
                  <p className="text-sm font-bold opacity-60 uppercase tracking-widest leading-relaxed">
                    Need a bespoke growth architecture? We thrive on the impossible.
                  </p>
                  <button onClick={() => scrollTo('cta')} className="pt-4 flex items-center gap-3 text-[#3b82f6] font-black text-xs uppercase tracking-widest mx-auto group-hover:gap-6 transition-all">
                    GET STARTED <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="why-us" className="py-24 md:py-48 bg-white text-[#002B5B] overflow-hidden rounded-[4rem] sm:mx-4 relative z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-12">
            <div className="grid lg:grid-cols-2 gap-20 lg:gap-32 items-center">
              <div className="animate-in fade-in slide-in-from-left-12 duration-1000"><GrowthPartnerGraphic /></div>
              <div className="space-y-12">
                <div className="space-y-6 text-center lg:text-left">
                  <div className="inline-flex px-4 py-1.5 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-[0.3em]">About WebIT Solutions</div>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]">Your Complete <br /> <span className="text-[#F9A825] italic underline decoration-blue-100 underline-offset-[12px]">Digital Growth Partner.</span></h2>
                </div>
                <div className="space-y-8">
                  <div className="flex gap-6 items-start group"><div className="mt-1 p-3.5 rounded-2xl bg-orange-50 text-orange-500 shadow-sm group-hover:scale-110 transition-transform"><Rocket className="w-6 h-6" /></div><div><p className="text-lg font-bold text-[#002B5B] opacity-90 leading-relaxed tracking-tight">We're a fully managed IT services provider company that builds, manages, and optimizes everything your business needs online.</p></div></div>
                  <div className="flex gap-6 items-start group"><div className="mt-1 p-3.5 rounded-2xl bg-blue-50 text-blue-500 shadow-sm group-hover:scale-110 transition-transform"><BarChart className="w-6 h-6" /></div><div><p className="text-lg font-bold text-[#002B5B] opacity-90 leading-relaxed tracking-tight">With recognition and 1,000+ businesses transformed, we bring enterprise-level expertise without the enterprise price tag.</p></div></div>
                  <div className="flex gap-6 items-start group"><div className="mt-1 p-3.5 rounded-2xl bg-green-50 text-green-500 shadow-sm group-hover:scale-110 transition-transform"><Target className="w-6 h-6" /></div><div><p className="text-lg font-bold text-[#002B5B] opacity-90 leading-relaxed tracking-tight">We create custom digital strategies that solve real problems, drive measurable results, and scale alongside your business.</p></div></div>
                </div>
                <div className="flex justify-center lg:justify-start pt-6">
                  <button onClick={() => scrollTo('cta')} className="group bg-[#3b82f6] text-white px-12 py-5 rounded-2xl font-black text-lg transition-all hover:bg-[#2563eb] shadow-2xl shadow-blue-500/20 active:scale-95 flex items-center gap-4">Learn More <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" /></button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US / BUILT FOR GROWTH SECTION */}
        <WhyChooseUs />

        <Integrations />
        <Portfolio />
        <ConnectivitySection />

        <section id="cta" className="relative py-32 md:py-56 px-4 overflow-hidden bg-[#01040a]">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,_#F9A825,_transparent_70%)]" />
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '60px 60px' }} />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center">
            <div className="text-center space-y-12 mb-20">
              <div className="inline-flex px-6 py-2 rounded-full border border-[#F9A825]/20 bg-[#F9A825]/5 text-[#F9A825] text-[11px] font-black uppercase tracking-[0.5em] animate-pulse">Final Growth Step</div>
              <h2 className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.85] text-white">Ready to <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F9A825] via-white to-[#F9A825] italic drop-shadow-[0_0_30px_rgba(249,168,37,0.3)]">DOMINATE?</span></h2>
              <p className="text-xl md:text-2xl text-white/40 font-bold max-w-3xl mx-auto leading-relaxed">Stop gambling with your digital presence. We build data-driven systems that generate <span className="text-white">predictable revenue</span> and measurable profit.</p>
            </div>
            <div className="w-full mb-20"><FinalCTAGraphic /></div>
            <div className="flex flex-col items-center gap-12">
              <button onClick={() => scrollTo('cta')} className="group relative bg-[#F9A825] text-white px-24 py-9 rounded-[2rem] font-black text-3xl hover:bg-[#ffb63a] transition-all shadow-[0_40px_80px_-20px_rgba(249,168,37,0.6)] active:scale-95 flex items-center gap-6">Book My Strategy Call <ArrowRight className="w-8 h-8 group-hover:translate-x-4 transition-transform" /></button>
              <div className="flex flex-wrap justify-center gap-12 opacity-30 text-[11px] font-black uppercase tracking-[0.4em] text-white">
                <span className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#F9A825]" /> NO TEMPLATES</span>
                <span className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#F9A825]" /> 100% PERFORMANCE</span>
                <span className="flex items-center gap-3"><CheckCircle2 className="w-4 h-4 text-[#F9A825]" /> GUARANTEED SCALE</span>
              </div>
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.6em] text-white/10 mt-24">LIMITED Q3 AVAILABILITY: 2 CLIENT SLOTS REMAINING</div>
          </div>
        </section>
      </main>

      {/* REDESIGNED DYNAMIC & EYE-CATCHING FOOTER */}
      <footer className="relative pt-32 pb-16 overflow-hidden bg-[#01040a] border-t border-white/5 selection:bg-[#F9A825]">
        {/* Dynamic Background Atmosphere */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[radial-gradient(circle_at_center,_rgba(249,168,37,0.06)_0%,_transparent_70%)] blur-[120px] rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.06)_0%,_transparent_70%)] blur-[100px] rounded-full translate-y-1/3 -translate-x-1/3 pointer-events-none" />
        
        {/* Background Digital Grid */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(circle at 1px 1px, white 0.5px, transparent 0)`, backgroundSize: '40px 40px' }} />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Top Section: Branding & High-Impact Newsletter Card */}
          <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-20 pb-28 border-b border-white/5 items-center">
            <div className="space-y-12 text-center lg:text-left">
              <div className="flex flex-col items-center lg:items-start gap-4">
                <div className="group relative">
                  <div className="absolute inset-[-4px] bg-[#002B5B] blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
                  <div className="relative bg-[#002B5B] p-3 rounded-2xl shadow-2xl border border-white/10 group-hover:rotate-12 transition-transform duration-500 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
                    <TrendingUp className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="flex flex-col -space-y-1">
                  <span className="text-4xl font-black tracking-tighter uppercase text-[#F9A825]">Web IT</span>
                  <span className="text-[14px] font-black tracking-[0.5em] uppercase text-white/30">Solutions</span>
                </div>
              </div>
              
              <h3 className="text-5xl md:text-6xl font-black text-white tracking-tighter leading-[0.9] max-w-xl mx-auto lg:mx-0">
                The architecture of <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F9A825] via-white to-[#F9A825] italic drop-shadow-[0_10px_20px_rgba(249,168,37,0.2)]">Market Dominance.</span>
              </h3>
              
              <p className="text-xl text-white/40 font-medium max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Join the exclusive network of founders and CEOs receiving our tactical playbooks for rapid digital scale.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-5 items-center">
                {[{ Icon: Twitter, label: 'X.com' }, { Icon: Linkedin, label: 'LinkedIn' }, { Icon: Instagram, label: 'Instagram' }, { Icon: Facebook, label: 'Meta' }].map((social, i) => (
                  <a key={i} href="#" className="w-14 h-14 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-white/40 hover:bg-[#F9A825] hover:text-white hover:border-[#F9A825] hover:-translate-y-2 transition-all duration-500 group/soc shadow-xl">
                    <social.Icon className="w-6 h-6 group-hover/soc:scale-110 transition-transform" />
                  </a>
                ))}
              </div>
            </div>

            {/* EYE-CATCHING NEWSLETTER CARD */}
            <div className="relative group perspective-1000">
              <div className="absolute inset-[-2px] bg-gradient-to-br from-[#F9A825] via-blue-500 to-purple-600 rounded-[3.5rem] blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-1000" />
              <div className="relative bg-[#080c14] border border-white/10 rounded-[3.5rem] p-12 shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden">
                {/* Visual Accent Decoration */}
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Mail className="w-56 h-56 -mr-16 -mt-16 rotate-12" />
                </div>
                
                <div className="relative z-10 space-y-8">
                  <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#F9A825]/20 bg-[#F9A825]/5 text-[#F9A825] text-[10px] font-black uppercase tracking-[0.4em]">
                    <Zap className="w-4 h-4 animate-pulse" />
                    Priority Intel
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="text-3xl font-black text-white tracking-tighter">Growth Protocol v3.0</h4>
                    <p className="text-base font-bold text-white/40 leading-relaxed max-w-sm">
                      Get direct access to our internal ROI frameworks, delivered every Tuesday morning.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <input 
                      type="email" 
                      placeholder="work@company.com" 
                      className="flex-1 bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#F9A825] focus:bg-white/[0.06] transition-all placeholder:text-white/20" 
                    />
                    <button className="bg-[#F9A825] text-white px-8 py-4 rounded-2xl hover:bg-[#ffb63a] transition-all shadow-[0_20px_40px_-10px_rgba(249,168,37,0.4)] active:scale-95 flex items-center justify-center gap-3 group/send">
                      <span className="font-black text-xs uppercase tracking-[0.2em]">Subscribe</span>
                      <Send className="w-4 h-4 group-hover/send:translate-x-1 group-hover/send:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                  
                  <div className="flex items-center gap-3 pt-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <img key={i} src={`https://i.pravatar.cc/100?u=sub${i}`} className="w-6 h-6 rounded-full border-2 border-[#080c14] grayscale" alt="Subscriber" />
                      ))}
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-white/20 italic">5,420+ Leaders already subscribed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Links Grid with Sophisticated Hover States */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16 py-28">
            {[
              { 
                title: 'SOLUTIONS', 
                links: [
                  { name: 'High-Performance Web', id: 'services' },
                  { name: 'Search Supremacy', id: 'services' },
                  { name: 'AI Automations', id: 'services' },
                  { name: 'Growth Frameworks', id: 'services' }
                ] 
              },
              { 
                title: 'COMPANY', 
                links: [
                  { name: 'Our Scale Ethos', id: 'why-us' },
                  { name: 'Growth Results', id: 'portfolio' },
                  { name: 'Strategy Methodology', id: 'why-choose' },
                  { name: 'Executive Contact', id: 'cta' }
                ] 
              },
              { 
                title: 'INFRASTRUCTURE', 
                links: [
                  { name: 'System Status', id: '#' },
                  { name: 'Security Protocol', id: '#' },
                  { name: 'Partner API', id: '#' },
                  { name: 'Client Portal', id: '#' }
                ] 
              },
              { 
                title: 'GOVERNANCE', 
                links: [
                  { name: 'Privacy Policy', id: '#' },
                  { name: 'Terms of Dominance', id: '#' },
                  { name: 'ROI Guarantee', id: '#' },
                  { name: 'Legal Disclaimer', id: '#' }
                ] 
              }
            ].map((section, idx) => (
              <div key={idx} className="space-y-10">
                <h5 className="text-[12px] font-black uppercase tracking-[0.6em] text-[#F9A825] flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-[#F9A825] rounded-full animate-pulse" />
                  {section.title}
                </h5>
                <ul className="space-y-5">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <button 
                        onClick={() => link.id.startsWith('#') ? null : scrollTo(link.id)} 
                        className="group/link text-[14px] font-bold text-white/40 hover:text-white transition-all flex items-center gap-3"
                      >
                        <div className="w-0 group-hover/link:w-3 h-[2px] bg-[#F9A825] transition-all duration-300 rounded-full" />
                        <span className="group-hover/link:translate-x-1 transition-transform duration-300 tracking-tight">
                          {link.name}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Final Branding & Status Bar */}
          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <span className="text-[10px] font-black uppercase tracking-[0.8em] text-white/10 select-none pointer-events-none">
                WEBIT SYSTEMS PROTOCOL V3
              </span>
              <div className="w-px h-4 bg-white/5 hidden md:block" />
              <div className="text-white/20 text-[11px] font-black uppercase tracking-[0.4em]">
                © {new Date().getFullYear()} ALL MARKET RIGHTS RESERVED.
              </div>
            </div>

            <div className="flex items-center gap-8">
              <div className="flex items-center gap-3 px-6 py-2 rounded-full bg-white/[0.03] border border-white/5 group cursor-help transition-colors hover:bg-white/[0.06]">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)] animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/50 group-hover:text-white/80 transition-colors">
                  System Cluster: Optimal
                </span>
              </div>
              <div className="flex items-center gap-2 group cursor-default">
                <Globe className="w-4 h-4 text-white/20 group-hover:text-[#F9A825] transition-colors" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/20 group-hover:text-white/40 transition-colors">Global Node</span>
              </div>
            </div>
          </div>

          {/* Massive Atmospheric Watermark Logo */}
          <div className="absolute bottom-[-12%] left-[-5%] opacity-[0.03] text-[25vw] font-black tracking-tighter text-white pointer-events-none select-none -rotate-6 animate-float-slow">
            WEBIT
          </div>
        </div>
      </footer>
      <StrategyAI />
      
      <style>{`
        .perspective-1000 { perspective: 1000px; }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50% { transform: translateY(-30px) rotate(-4deg); }
        }
        .animate-float-slow {
          animation: float-slow 15s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
