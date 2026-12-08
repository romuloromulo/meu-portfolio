import React from "react";
import { Briefcase, GraduationCap, MapPin, ArrowRight } from "lucide-react";
import { HashLink } from "react-router-hash-link";

const Sobre: React.FC = () => {
  return (
    <section id="Sobre" className="container mx-auto px-4 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Cabeçalho da Seção */}
        <div className="mb-10">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-mono">
            // sobre mim
          </h2>
          <div className="h-px w-full bg-white/10 mt-4" />
        </div>

        {/* Layout Editorial em 2 Colunas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Coluna Esquerda: Narrativa Natural (baseada no LinkedIn) */}
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-cool-black-200 leading-relaxed">
            <p>
              Sou Engenheiro de Software Full Stack com experiência no
              desenvolvimento de soluções que combinam desempenho,
              escalabilidade e manutenibilidade. Atualmente atuo no
              desenvolvimento de uma plataforma corporativa interna do{" "}
              <span className="text-white font-medium">Grupo Equatorial</span>{" "}
              (via EQTLab/Digisystem), onde contribuí para uma redução expressiva
              de latência por meio de estratégias de cache com{" "}
              <span className="text-white font-medium">Redis</span>, para a
              evolução da cobertura de testes automatizados — reduzindo riscos de
              regressão nas entregas — e na implementação de autenticação e
              controle de acesso seguindo boas práticas de segurança.
            </p>

            <p>
              Atuo tanto no back-end quanto no front-end. No back-end, trabalho
              com <span className="text-white font-medium">Node.js, TypeScript e Express</span>{" "}
              na construção de APIs e arquiteturas BFF, além de microsserviços em{" "}
              <span className="text-white font-medium">Java com Spring Boot e Quarkus</span>,
              otimização de consultas SQL e integrações entre sistemas. No
              front-end, trabalho principalmente com{" "}
              <span className="text-white font-medium">React e Next.js</span>,
              desenvolvendo interfaces performáticas, componentes reutilizáveis e
              integrações eficientes com APIs, além de possuir experiência em
              desenvolvimento mobile com{" "}
              <span className="text-white font-medium">React Native</span>.
            </p>

            <p>
              Minha experiência inclui bancos de dados relacionais e não
              relacionais (PostgreSQL, MySQL e MongoDB), Redis, testes
              automatizados (Jest e Vitest), documentação de APIs
              (Swagger/OpenAPI), Docker e metodologias ágeis (Scrum). Utilizo
              ferramentas de desenvolvimento assistido por IA, como Claude Code,
              ChatGPT, Cursor e Codex, integradas ao meu fluxo de trabalho para
              aumentar a produtividade e acelerar entregas sem abrir mão da
              qualidade do código.
            </p>
          </div>

          {/* Coluna Direita: Resumo Objetivo */}
          <aside className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#12121a]/80 p-6 sm:p-7 space-y-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/5 text-indigo-400 mt-0.5">
                  <Briefcase size={16} />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-cool-black-200">
                    Atuação Atual
                  </span>
                  <p className="text-sm font-semibold text-white">
                    Grupo Equatorial (via EQTLab/Digisystem)
                  </p>
                  <p className="text-xs text-cool-black-200 mt-0.5">
                    Engenheiro de Software Full Stack
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/5 text-indigo-400 mt-0.5">
                  <GraduationCap size={16} />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-cool-black-200">
                    Formação
                  </span>
                  <p className="text-sm font-semibold text-white">
                    Análise e Desenvolvimento de Sistemas
                  </p>
                  <p className="text-xs text-cool-black-200 mt-0.5">
                    Centro Universitário UNDB
                  </p>
                </div>
              </div>

              <div className="h-px bg-white/5" />

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-white/5 text-indigo-400 mt-0.5">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-cool-black-200">
                    Localização
                  </span>
                  <p className="text-sm font-semibold text-white">
                    São Luís, Maranhão
                  </p>
                  <p className="text-xs text-cool-black-200 mt-0.5">
                    Disponível para atuação remota ou híbrida
                  </p>
                </div>
              </div>
            </div>

            {/* Fechamento natural igual ao LinkedIn */}
            <div className="pt-4 border-t border-white/10">
              <HashLink
                smooth
                to="/#Contato"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors group"
              >
                <span>Vamos conversar?</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </HashLink>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Sobre;
