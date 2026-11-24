import React from "react";
import { ProjectsProvider } from "../context/ProjectsContext";
import ProjectsGrid from "../components/projects/ProjectsGrid";

const Projetos: React.FC = () => {
  return (
    <ProjectsProvider>
      <div className="w-full">
        <ProjectsGrid />
      </div>
    </ProjectsProvider>
  );
};

export default Projetos;
