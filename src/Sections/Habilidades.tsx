import React, { useState } from "react";
import { habilidades } from "../data/habilidades";
import { SkillCategory } from "../types/portfolio";
import { TechIcon } from "../components/common/TechIcon";

const categories: ("Todas" | SkillCategory)[] = [
  "Todas",
  "Backend & APIs",
  "Databases & Cache",
  "Frontend & Mobile",
  "Testing & Quality",
  "DevOps & Ferramentas",
];

const Habilidades: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"Todas" | SkillCategory>("Todas");

  const filteredSkills = habilidades.filter((skill) =>
    activeCategory === "Todas" ? true : skill.category === activeCategory
  );

  return (
    <section id="Habilidades" className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center justify-center text-center">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-mono">
          // stack & tecnologias
        </h2>
        <p className="text-sm md:text-base text-cool-black-100 max-w-xl mb-8">
          Ecossistema de tecnologias aplicadas na construção de sistemas corporativos de alta performance, APIs escaláveis e interfaces modernas.
        </p>

        {/* Categorias */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "bg-white/5 text-cool-black-100 hover:bg-white/10 hover:text-white border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid de Habilidades */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 w-full max-w-5xl">
          {filteredSkills.map((tecnologia) => (
            <div
              key={tecnologia.id}
              className={`group relative flex flex-col items-center justify-center p-4 rounded-xl border transition-all duration-300 ${
                tecnologia.highlight
                  ? "border-indigo-500/30 bg-[#12121a]/90 hover:border-indigo-500/60 hover:shadow-lg hover:shadow-indigo-500/10"
                  : "border-white/5 bg-[#12121a]/50 hover:border-white/20 hover:bg-[#12121a]"
              }`}
            >
              {tecnologia.highlight && (
                <span className="absolute top-2 right-2 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
              )}

              <div className="mb-2 p-3 rounded-lg bg-white/5 group-hover:scale-110 group-hover:bg-white/10 transition-transform duration-300">
                <TechIcon name={tecnologia.name} size={32} />
              </div>
              <span className="text-xs md:text-sm font-semibold text-white tracking-wide">
                {tecnologia.name}
              </span>
              <span className="text-[10px] text-cool-black-200 mt-0.5">
                {tecnologia.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Habilidades;
