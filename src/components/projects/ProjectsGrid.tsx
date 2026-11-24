import React, { useContext } from "react";
import { Search } from "lucide-react";
import { ProjectsContext } from "../../context/ProjectsContext";
import ProjectSingle from "./ProjectSingle";
import ProjectsFilter from "./ProjectsFilter";

const ProjectsGrid: React.FC = () => {
  const {
    projects,
    searchProject,
    setSearchProject,
    searchProjectsByTitle,
    selectProject,
    setSelectProject,
    selectProjectsByCategory,
  } = useContext(ProjectsContext);

  const displayedProjects = searchProject.trim()
    ? searchProjectsByTitle
    : selectProject
    ? selectProjectsByCategory
    : projects;

  return (
    <section id="Portfolio" className="py-16 px-4 container mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-mono">
          // projetos selecionados
        </h2>
        <p className="text-sm md:text-base text-cool-black-100 max-w-xl mx-auto">
          Aplicações reais em produção, totens de eventos corporativos e produtos web de alta escala.
        </p>
      </div>

      {/* Controles de Busca e Filtro */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10 max-w-6xl mx-auto mb-8">
        {/* Barra de Busca */}
        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cool-black-200 h-4 w-4" />
          <input
            value={searchProject}
            onChange={(e) => setSearchProject(e.target.value)}
            type="search"
            placeholder="Buscar por título..."
            className="w-full rounded-xl border border-white/10 bg-white/5 pl-9 pr-4 py-2 text-sm text-white placeholder:text-cool-black-200 focus:border-indigo-500/50 focus:bg-white/[0.08] focus:outline-none transition-all"
            aria-label="Buscar projetos"
          />
        </div>

        {/* Filtros em Pílula */}
        <ProjectsFilter
          setSelectProject={setSelectProject}
          selectProject={selectProject}
        />
      </div>

      {/* Grid de Cards de Projetos */}
      <div className="max-w-6xl mx-auto">
        {displayedProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project) => (
              <ProjectSingle key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl">
            <p className="text-cool-black-200 text-sm">
              Nenhum projeto encontrado com os filtros atuais.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsGrid;
