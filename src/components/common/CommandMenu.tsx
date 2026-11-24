import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  FileDown,
  Mail,
  Check,
  ExternalLink,
  Github,
  Linkedin,
  MessageCircle,
  Home,
  User,
  Cpu,
  FolderGit2,
  Send,
  X,
} from "lucide-react";
import Curriculo from "../../assets/CV_ROMULO_VIANA_2026.pdf";
import { projectsData } from "../../data/projects";

interface CommandItem {
  id: string;
  label: string;
  category: "Navegação" | "Ações Rápidas" | "Projetos em Destaque";
  icon: React.ReactNode;
  action: () => void;
}

interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandMenu: React.FC<CommandMenuProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const email = "romuloviana.dev@gmail.com";

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
      onClose();
    }, 1500);
  };

  const scrollToSection = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const items: CommandItem[] = [
    // Navegação
    {
      id: "nav-home",
      label: "Ir para Início",
      category: "Navegação",
      icon: <Home size={16} />,
      action: () => scrollToSection("Home"),
    },
    {
      id: "nav-sobre",
      label: "Ir para Sobre Mim & Trajetória",
      category: "Navegação",
      icon: <User size={16} />,
      action: () => scrollToSection("Sobre"),
    },
    {
      id: "nav-skills",
      label: "Ir para Tecnologias & Stack",
      category: "Navegação",
      icon: <Cpu size={16} />,
      action: () => scrollToSection("Habilidades"),
    },
    {
      id: "nav-projects",
      label: "Ir para Projetos Selecionados",
      category: "Navegação",
      icon: <FolderGit2 size={16} />,
      action: () => scrollToSection("Portfolio"),
    },
    {
      id: "nav-contact",
      label: "Ir para Contato",
      category: "Navegação",
      icon: <Send size={16} />,
      action: () => scrollToSection("Contato"),
    },

    // Ações Rápidas
    {
      id: "action-copy-email",
      label: copied ? "E-mail copiado!" : "Copiar E-mail (romuloviana.dev@gmail.com)",
      category: "Ações Rápidas",
      icon: copied ? <Check size={16} className="text-emerald-400" /> : <Mail size={16} />,
      action: copyEmail,
    },
    {
      id: "action-cv",
      label: "Baixar Currículo (PDF)",
      category: "Ações Rápidas",
      icon: <FileDown size={16} />,
      action: () => {
        window.open(Curriculo, "_blank");
        onClose();
      },
    },
    {
      id: "action-whatsapp",
      label: "Abrir Conversa no WhatsApp",
      category: "Ações Rápidas",
      icon: <MessageCircle size={16} />,
      action: () => {
        window.open(
          "https://wa.me/5598982182264?text=Ol%C3%A1%20R%C3%B4mulo%2C%20vi%20seu%20portf%C3%B3lio%21",
          "_blank"
        );
        onClose();
      },
    },
    {
      id: "action-github",
      label: "Acessar Perfil no GitHub",
      category: "Ações Rápidas",
      icon: <Github size={16} />,
      action: () => {
        window.open("https://github.com/romuloromulo", "_blank");
        onClose();
      },
    },
    {
      id: "action-linkedin",
      label: "Acessar Perfil no LinkedIn",
      category: "Ações Rápidas",
      icon: <Linkedin size={16} />,
      action: () => {
        window.open("https://www.linkedin.com/in/romulorviana", "_blank");
        onClose();
      },
    },

    // Projetos em Destaque
    ...projectsData.slice(0, 4).map((p) => ({
      id: `proj-${p.id}`,
      label: `Projeto: ${p.title} (${p.category})`,
      category: "Projetos em Destaque" as const,
      icon: <ExternalLink size={16} />,
      action: () => {
        if (p.linkSite) {
          window.open(p.linkSite, "_blank");
        } else if (p.linkGit) {
          window.open(p.linkGit, "_blank");
        }
        onClose();
      },
    })),
  ];

  const filteredItems = items.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % (filteredItems.length || 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % (filteredItems.length || 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#12121a] shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
          <Search size={18} className="text-cool-black-200" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Digite um comando, seção ou projeto..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-cool-black-200 focus:outline-none font-mono"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-cool-black-200 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* List of items */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filteredItems.length > 0 ? (
            filteredItems.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-all ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                      : "text-cool-black-100 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={isSelected ? "text-white" : "text-cool-black-200"}>
                      {item.icon}
                    </span>
                    <span className="font-medium text-xs md:text-sm">{item.label}</span>
                  </div>
                  <span
                    className={`text-[10px] font-mono rounded px-1.5 py-0.5 ${
                      isSelected ? "bg-indigo-500/40 text-white" : "bg-white/5 text-cool-black-200"
                    }`}
                  >
                    {item.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="text-center py-8 text-xs text-cool-black-200 font-mono">
              Nenhum comando encontrado para "{query}"
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2 border-t border-white/5 bg-white/[0.02] flex items-center justify-between text-[11px] font-mono text-cool-black-200">
          <span>Use as setas ↑ ↓ para navegar</span>
          <span>ESC para fechar</span>
        </div>
      </div>
    </div>
  );
};

