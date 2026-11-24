import React from "react";
import Detalhes from "../components/contato/detalhesContato";
import FormularioContato from "../components/contato/formularioContato";

const Formulario: React.FC = () => {
  return (
    <section id="Contato" className="container mx-auto px-4 py-20">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-2 font-mono">
            // iniciar uma conversa
          </h2>
          <p className="text-sm md:text-base text-cool-black-100 max-w-xl mx-auto">
            Tem um projeto em mente, busca reforço técnico full stack ou quer trocar uma ideia sobre arquitetura e desenvolvimento?
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 items-stretch justify-center">
          <FormularioContato />
          <Detalhes />
        </div>
      </div>
    </section>
  );
};

export default Formulario;
