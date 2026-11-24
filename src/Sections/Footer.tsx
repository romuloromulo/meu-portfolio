import React from "react";
import { Github, Linkedin, MessageCircle, ArrowUp } from "lucide-react";
import AppFooterCopyright from "../components/Layout/AppFooterCopyright";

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

const AppFooter: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-white/10 bg-[#0b0b0f] pt-16 pb-12 px-4">
      <div className="container mx-auto max-w-5xl flex flex-col items-center">
        {/* Voltar ao Topo */}
        <button
          onClick={scrollToTop}
          type="button"
          className="mb-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-mono text-cool-black-100 hover:text-white transition-all hover:-translate-y-0.5"
          aria-label="Voltar ao topo da página"
        >
          <ArrowUp size={14} />
          <span>Voltar ao topo</span>
        </button>

        {/* Links Sociais */}
        <div className="flex items-center gap-4 mb-8">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-xl border border-white/10 bg-[#12121a] hover:bg-white/10 text-cool-black-100 hover:text-white transition-all hover:-translate-y-0.5"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>

        <AppFooterCopyright />
      </div>
    </footer>
  );
};

export default AppFooter;
