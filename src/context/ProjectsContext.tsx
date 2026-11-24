import { useState, createContext, ReactNode } from "react";
import { projectsData } from "../data/projects";
import { Project } from "../types/portfolio";

export interface ProjectsContextType {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  searchProject: string;
  setSearchProject: (value: string) => void;
  searchProjectsByTitle: Project[];
  selectProject: string;
  setSelectProject: (value: string) => void;
  selectProjectsByCategory: Project[];
}

export const ProjectsContext = createContext<ProjectsContextType>({} as ProjectsContextType);

export const ProjectsProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(projectsData);
  const [searchProject, setSearchProject] = useState("");
  const [selectProject, setSelectProject] = useState("");

  // Search projects by project title
  const searchProjectsByTitle = projects.filter((item) => {
    if (!searchProject.trim()) return true;
    return item.title.toLowerCase().includes(searchProject.toLowerCase());
  });

  // Select projects by project category
  const selectProjectsByCategory = projects.filter((item) => {
    if (!selectProject) return true;
    return item.category.toLowerCase().includes(selectProject.toLowerCase());
  });

  return (
    <ProjectsContext.Provider
      value={{
        projects,
        setProjects,
        searchProject,
        setSearchProject,
        searchProjectsByTitle,
        selectProject,
        setSelectProject,
        selectProjectsByCategory,
      }}
    >
      {children}
    </ProjectsContext.Provider>
  );
};

