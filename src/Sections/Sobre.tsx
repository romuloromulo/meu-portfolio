import React from "react";
import {
  Building2,
  Zap,
  ShieldCheck,
  Bot,
  GraduationCap,
  MapPin,
  Layers,
  Sparkles,
} from "lucide-react";

const Sobre: React.FC = () => {
  return (
    <section id="Sobre" className="container mx-auto px-4 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Cabeçalho da Seção */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-mono">
            // sobre mim & trajetória
          </h2>
          <p className="text-sm md:text-base text-cool-black-100 max-w-xl mx-auto">
            Combinando sólida base de engenharia de software com ferramentas modernas para entregar produtos escaláveis e de alta performance.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 1: Atuação Corporativa (2 colunas) */}
          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-md border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 text-xs font-mono font-medium text-indigo-300">
                  <Building2 size={13} />
                  Atuação Corporativa
                </span>
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  Ativo • EQTLab / Digisystem
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                Plataforma Corporativa • Grupo Equatorial Energia
              </h3>
              <p className="text-xs sm:text-sm text-cool-black-200 leading-relaxed mb-6">
                Atuação no desenvolvimento e sustentação de sistemas de missão crítica para um dos maiores conglomerados do setor elétrico brasileiro, com foco em estabilidade, conformidade e tempo de resposta.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/5">
                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-indigo-400 mb-1">
                    <Zap size={16} />
                    <span className="text-xs font-bold text-white">Cache & Latência</span>
                  </div>
                  <p className="text-[11px] text-cool-black-200 leading-snug">
                    Redução drástica do tempo de resposta de APIs com Redis e otimização SQL.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-emerald-400 mb-1">
                    <ShieldCheck size={16} />
                    <span className="text-xs font-bold text-white">Confiabilidade</span>
                  </div>
                  <p className="text-[11px] text-cool-black-200 leading-snug">
                    Suites de testes automatizados com Vitest e Jest aumentando a segurança de deploys.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5">
                  <div className="flex items-center gap-2 text-purple-400 mb-1">
                    <Layers size={16} />
                    <span className="text-xs font-bold text-white">BFF & Java</span>
                  </div>
                  <p className="text-[11px] text-cool-black-200 leading-snug">
                    Arquiteturas BFF em Node/TypeScript conectadas a microsserviços em Java (Quarkus).
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Metodologia & IA (1 coluna) */}
          <div className="rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-purple-500/30 bg-purple-500/10 px-2.5 py-1 text-xs font-mono font-medium text-purple-300 mb-4">
                <Bot size={13} />
                Engenharia Aumentada
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                IA & Métodos Ágeis
              </h3>
              <p className="text-xs sm:text-sm text-cool-black-200 leading-relaxed mb-4">
                Uso pragmático de ferramentas de IA (Claude Code, GitHub Copilot, Cursor) perfeitamente integradas ao fluxo Scrum para acelerar entregas sem abrir mão de cobertura de código e design patterns sólidos.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-white/[0.03] border border-white/5 mt-4">
              <span className="text-[11px] font-mono text-purple-300">
                ✦ Foco: Produtividade máxima com código limpo e sustentável.
              </span>
            </div>
          </div>

          {/* Card 3: Formação & Base (1 coluna) */}
          <div className="rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-xs font-mono font-medium text-amber-300 mb-4">
                <GraduationCap size={13} />
                Formação & Base
              </div>

              <h3 className="text-lg font-bold text-white mb-2">
                Graduação em ADS
              </h3>
              <p className="text-xs sm:text-sm text-cool-black-200 leading-relaxed mb-4">
                Formado em <strong className="text-white">Análise e Desenvolvimento de Sistemas</strong> pelo Centro Universitário UNDB, com ênfase em arquitetura de software, bancos de dados e engenharia de requisitos.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-cool-black-100 pt-3 border-t border-white/5">
              <MapPin size={14} className="text-indigo-400" />
              <span>São Luís, MA • Remoto / Híbrido</span>
            </div>
          </div>

          {/* Card 4: Front-end & Experiência (2 colunas) */}
          <div className="md:col-span-2 rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 flex flex-col justify-between hover:border-indigo-500/30 transition-all duration-300">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-mono font-medium text-emerald-300 mb-4">
                <Sparkles size={13} />
                Front-end & Mobile
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Interfaces Modernas & Acabamento Refinado
              </h3>
              <p className="text-xs sm:text-sm text-cool-black-200 leading-relaxed mb-4">
                Além do back-end robusto, dedico atenção minuciosa à experiência do usuário: tipografia, acessibilidade, micro-interações fluidas e desempenho com React, Next.js e Tailwind CSS. Experiência também na criação de apps móveis com React Native e projetos sob encomenda para festivais culturais de grande porte.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/5">
              {["Next.js App Router", "React 18+", "Tailwind CSS", "React Native", "UI/UX & Responsividade"].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-md bg-white/5 text-[11px] font-mono text-cool-black-100 border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Sobre;
