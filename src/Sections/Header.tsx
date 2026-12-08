import React, { useState } from "react";
import NavbarC from "../components/Layout/Navbar";
import Curriculo from "../assets/CV_ROMULO_VIANA_2026.pdf";
import developerDark from "../images/developer-dark.svg";
import {
  FileDown,
  Mail,
  Check,
  ArrowDown,
  Github,
  Linkedin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { HashLink } from "react-router-hash-link";

interface HeaderProps {
  onOpenCommandMenu?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenCommandMenu }) => {
  const [copied, setCopied] = useState(false);
  const email = "romuloviana.dev@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error("Falha ao copiar e-mail", err);
    }
  };

  const socialLinks = [
    {
      label: "GitHub",
      icon: <Github size={18} />,
      url: "https://github.com/romuloromulo",
    },
    {
      label: "LinkedIn",
      icon: <Linkedin size={18} />,
      url: "https://www.linkedin.com/in/romulorviana",
    },
    {
      label: "WhatsApp",
      icon: <MessageCircle size={18} />,
      url: "https://wa.me/5598982182264?text=Ol%C3%A1%20R%C3%B4mulo%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%21",
    },
  ];

  const highlights = [
    { label: "Experiência", value: "+3 anos" },
    { label: "Atuação Atual", value: "Grupo Equatorial" },
    { label: "Foco Principal", value: "Full Stack & Cloud" },
    { label: "Disponibilidade", value: "Remoto / Híbrido" },
  ];

  return (
    <section id="Home" className="relative min-h-[92vh] flex flex-col justify-between pt-24 pb-12 px-4 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[550px] bg-gradient-to-b from-indigo-500/15 via-purple-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10"
      />

      <NavbarC onOpenCommandMenu={onOpenCommandMenu} />

      <div className="container mx-auto max-w-6xl flex-1 flex flex-col justify-center mt-6 mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Coluna da Esquerda: Textos & Ações */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Live Status Pill */}
            {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-mono font-medium text-emerald-300">
                no Grupo Equatorial • Aberto a novos projetos
              </span>
            </div> */}

            {/* Título Principal */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              Olá, eu sou{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-indigo-200">
                Rômulo Viana
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-cool-black-100 font-medium mb-4 leading-relaxed font-mono">
              Engenheiro de Software Full Stack
            </p>

            <p className="text-sm sm:text-base text-cool-black-200 max-w-xl mb-8 leading-relaxed">
              Experiência no desenvolvimento de soluções que combinam desempenho, escalabilidade e manutenibilidade — atuando de ponta a ponta entre back-end, front-end e aplicações mobile.
            </p>

            {/* Botões de Ação */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8">
              <HashLink
                smooth
                to="/#Portfolio"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Sparkles size={16} />
                <span>Ver Projetos</span>
                <ArrowDown size={14} />
              </HashLink>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white text-sm font-semibold backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
                title="Copiar endereço de e-mail"
              >
                {copied ? (
                  <>
                    <Check size={16} className="text-emerald-400" />
                    <span className="text-emerald-300 font-mono text-xs">E-mail copiado!</span>
                  </>
                ) : (
                  <>
                    <Mail size={16} className="text-indigo-400" />
                    <span>Copiar E-mail</span>
                  </>
                )}
              </button>

              <a
                href={Curriculo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-cool-black-100 hover:text-white text-sm font-semibold backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
              >
                <FileDown size={16} />
                <span>Currículo</span>
              </a>
            </div>

            {/* Links Sociais */}
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-cool-black-100 hover:text-white transition-all hover:-translate-y-0.5"
                  aria-label={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Coluna da Direita: Ilustração integrada de forma harmônica */}
          <div className="lg:col-span-5 flex justify-center items-center relative mt-4 lg:mt-0">
            {/* Brilho ambiente sutil atrás da ilustração para integrar ao fundo escuro */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full bg-indigo-500/15 blur-[90px]" />
            </div>

            <img
              src={developerDark}
              alt="Ilustração Desenvolvedor"
              className="relative z-10 w-full max-w-[360px] lg:max-w-[420px] h-auto object-contain drop-shadow-[0_20px_45px_rgba(64,123,255,0.18)] transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>

      {/* Régua de Provas Técnicas */}
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-3 rounded-2xl border border-white/10 bg-[#12121a]/70 backdrop-blur-md">
          {highlights.map((item) => (
            <div key={item.label} className="text-center p-3 rounded-xl hover:bg-white/5 transition-colors">
              <p className="text-xs font-mono text-cool-black-200 mb-0.5">{item.label}</p>
              <p className="text-sm md:text-base font-bold text-white tracking-wide">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Header;
