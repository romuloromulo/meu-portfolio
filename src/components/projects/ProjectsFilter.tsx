import React from "react";

interface ProjectsFilterProps {
  setSelectProject: (category: string) => void;
  selectProject?: string;
}

const filterOptions = [
  { label: "Todos", value: "" },
  { label: "Web Apps", value: "Web App" },
  { label: "Mobile", value: "Mobile App" },
  { label: "Totem Interativo", value: "Totem Interativo" },
  { label: "SaaS", value: "SaaS" },
];

const ProjectsFilter: React.FC<ProjectsFilterProps> = ({
  setSelectProject,
  selectProject = "",
}) => {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {filterOptions.map((option) => {
        const isActive = selectProject === option.value;
        return (
          <button
            key={option.label}
            type="button"
            onClick={() => setSelectProject(option.value)}
            className={`px-3.5 py-1.5 rounded-lg text-xs md:text-sm font-medium transition-all ${
              isActive
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20"
                : "bg-white/5 text-cool-black-100 hover:bg-white/10 hover:text-white border border-white/5"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

export default ProjectsFilter;
