import React from "react";

const AppFooterCopyright: React.FC = () => {
  return (
    <div className="text-center font-mono text-xs text-cool-black-200">
      <p>
        &copy; {new Date().getFullYear()}{" "}
        <span className="text-white font-semibold">Rômulo Viana</span> • Desenvolvido com{" "}
        <span className="text-indigo-400">React</span>,{" "}
        <span className="text-indigo-400">TypeScript</span> &{" "}
        <span className="text-indigo-400">Tailwind CSS</span>
      </p>
    </div>
  );
};

export default AppFooterCopyright;
