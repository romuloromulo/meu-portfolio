import React from "react";
import {
  BiLogoReact,
  BiLogoJavascript,
  BiLogoTailwindCss,
  BiLogoGithub,
  BiLogoTypescript,
  BiLogoDocker,
  BiLogoHtml5,
} from "react-icons/bi";
import {
  SiNextdotjs,
  SiMysql,
  SiNodedotjs,
  SiJest,
  SiPrisma,
  SiPython,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiExpress,
  SiVitest,
  SiSwagger,
  SiQuarkus,
  SiSpringboot,
  SiGit,
  SiVercel,
  SiSupabase,
  SiRedux,
  SiCssmodules,
} from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { FaCcStripe } from "react-icons/fa";
import { RiSupabaseLine } from "react-icons/ri";
import { Code2 } from "lucide-react";

interface TechIconProps {
  name: string;
  size?: number;
  className?: string;
}

export const getTechIcon = (name: string, size = 18): React.ReactNode => {
  const normalized = name.toLowerCase().trim();

  switch (normalized) {
    case "typescript":
      return <BiLogoTypescript size={size} className="text-[#3178c6]" />;
    case "javascript":
      return <BiLogoJavascript size={size} className="text-[#f7df1e]" />;
    case "react":
    case "react js":
      return <BiLogoReact size={size} className="text-[#61dafb]" />;
    case "react native":
      return <BiLogoReact size={size} className="text-[#61dafb]" />;
    case "next.js":
    case "nextjs":
      return <SiNextdotjs size={size} className="text-white" />;
    case "node.js":
    case "nodejs":
      return <SiNodedotjs size={size} className="text-[#5fa04e]" />;
    case "express":
      return <SiExpress size={size} className="text-[#e2e8f0]" />;
    case "java":
      return <FaJava size={size} className="text-[#f89820]" />;
    case "quarkus":
      return <SiQuarkus size={size} className="text-[#4695eb]" />;
    case "spring boot":
    case "springboot":
      return <SiSpringboot size={size} className="text-[#6db33f]" />;
    case "postgresql":
      return <SiPostgresql size={size} className="text-[#336791]" />;
    case "mysql":
      return <SiMysql size={size} className="text-[#4479a1]" />;
    case "mongodb":
      return <SiMongodb size={size} className="text-[#47a248]" />;
    case "redis":
      return <SiRedis size={size} className="text-[#dc382d]" />;
    case "docker":
      return <BiLogoDocker size={size} className="text-[#2496ed]" />;
    case "prisma":
      return <SiPrisma size={size} className="text-white" />;
    case "supabase":
      return <SiSupabase size={size} className="text-[#3ecf8e]" />;
    case "jest":
      return <SiJest size={size} className="text-[#c21325]" />;
    case "vitest":
      return <SiVitest size={size} className="text-[#fcc72b]" />;
    case "swagger":
      return <SiSwagger size={size} className="text-[#85ea2d]" />;
    case "tailwind css":
    case "tailwind":
      return <BiLogoTailwindCss size={size} className="text-[#38bdf8]" />;
    case "git":
      return <SiGit size={size} className="text-[#f05032]" />;
    case "github":
      return <BiLogoGithub size={size} className="text-white" />;
    case "python":
      return <SiPython size={size} className="text-[#3776ab]" />;
    case "vercel":
      return <SiVercel size={size} className="text-white" />;
    case "stripe":
      return <FaCcStripe size={size} className="text-[#635bff]" />;
    case "redux":
      return <SiRedux size={size} className="text-[#764abc]" />;
    case "html5":
    case "html":
      return <BiLogoHtml5 size={size} className="text-[#e34f26]" />;
    case "css":
    case "css modules":
      return <SiCssmodules size={size} className="text-[#264de4]" />;
    default:
      return <Code2 size={size} className="text-indigo-400" />;
  }
};

export const TechIcon: React.FC<TechIconProps> = ({ name, size = 18, className = "" }) => {
  return (
    <span className={`inline-flex items-center justify-center ${className}`} title={name}>
      {getTechIcon(name, size)}
    </span>
  );
};

export const TechBadge: React.FC<{ name: string; size?: "sm" | "md" }> = ({
  name,
  size = "sm",
}) => {
  const isSm = size === "sm";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 font-mono text-xs font-medium text-cool-black-100 hover:border-indigo-500/30 hover:bg-white/10 transition-colors ${
        isSm ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-xs"
      }`}
    >
      <TechIcon name={name} size={isSm ? 13 : 15} />
      <span>{name}</span>
    </span>
  );
};

