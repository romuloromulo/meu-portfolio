import React from "react";
import { Project } from "../../types/portfolio";
import { TechBadge } from "../common/TechIcon";
import { ExternalLink, Github, Wrench, Sparkles } from "lucide-react";

interface ProjectSingleProps {
  project: Project;
}

const ProjectSingle: React.FC<ProjectSingleProps> = ({ project }) => {
  const {
    title,
    subtitle,
    category,
    description,
    img,
    linkSite,
    linkGit,
    technologies,
    underMaintenance,
    maintenanceReason,
    featured,
    inProduction,
    metrics,
  } = project;

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#12121a] hover:border-indigo-500/40 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 h-full w-full max-w-sm sm:max-w-none">
      <div>
        {/* Banner com Imagem */}
        <div className="relative aspect-video w-full overflow-hidden bg-black/40">
          <img
            src={img}
            alt={title}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12121a] via-transparent to-transparent opacity-80" />

          {/* Badges de Status no Banner */}
          <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 z-10">
            {inProduction && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Em Produção
              </span>
            )}
            {featured && !inProduction && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-1 text-[11px] font-semibold text-indigo-300 backdrop-blur-md">
                <Sparkles size={11} />
                Destaque
              </span>
            )}
            {underMaintenance && (
              <div className="group/tooltip relative">
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 border border-amber-500/30 px-2.5 py-1 text-[11px] font-semibold text-amber-300 backdrop-blur-md cursor-help">
                  <Wrench size={11} />
                  Manutenção
                </span>
                <div className="absolute right-0 top-full mt-2 w-52 rounded-lg border border-white/10 bg-[#1a1a24] p-2 text-[11px] text-cool-black-100 shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all duration-200 z-30">
                  {maintenanceReason || "Serviço em processo de atualização de infraestrutura."}
                </div>
              </div>
            )}
          </div>

          <div className="absolute bottom-3 left-3 z-10">
            <span className="rounded-md border border-white/10 bg-black/60 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-cool-black-100 backdrop-blur-md">
              {category}
            </span>
          </div>
        </div>

        {/* Informações do Projeto */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-indigo-400/80 font-mono mt-0.5">
              {subtitle}
            </p>
          )}

          <p className="text-xs sm:text-sm text-cool-black-200 line-clamp-3 mt-3 leading-relaxed">
            {description}
          </p>

          {metrics && (
            <div className="mt-3 text-[11px] font-mono text-emerald-400/90 flex items-center gap-1">
              <span>✦</span> {metrics}
            </div>
          )}

          {/* Tecnologias */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {technologies.map((tec) => (
              <TechBadge key={tec} name={tec} size="sm" />
            ))}
          </div>
        </div>
      </div>

      {/* Ações / Links */}
      <div className="flex items-center justify-between border-t border-white/5 bg-white/[0.02] px-5 py-3.5 mt-2">
        <div className="flex items-center gap-3">
          {linkSite && (
            <a
              href={linkSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-indigo-400 transition-colors"
            >
              <span>Acessar</span>
              <ExternalLink size={13} />
            </a>
          )}
          {linkGit && (
            <a
              href={linkGit}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cool-black-100 hover:text-white transition-colors"
            >
              <Github size={13} />
              <span>Código</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectSingle;
