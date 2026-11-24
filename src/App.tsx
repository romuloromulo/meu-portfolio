import { useState, useEffect } from "react";
import Sobre from "./Sections/Sobre";
import Habilidades from "./Sections/Habilidades";
import Projetos from "./Sections/Projetos";
import { BrowserRouter } from "react-router-dom";
import Formulario from "./Sections/Formulario";
import AppFooter from "./Sections/Footer";
import Header from "./Sections/Header";
import { CommandMenu } from "./components/common/CommandMenu";

function App() {
  const [isCommandOpen, setIsCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <BrowserRouter>
      <div className="bg-[#0b0b0f] text-[#efeff5] min-h-screen selection:bg-indigo-500/30 selection:text-indigo-200">
        <Header onOpenCommandMenu={() => setIsCommandOpen(true)} />
        <Sobre />
        <Habilidades />
        <Projetos />
        <Formulario />
        <AppFooter />
        <CommandMenu
          isOpen={isCommandOpen}
          onClose={() => setIsCommandOpen(false)}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
