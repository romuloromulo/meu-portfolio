import React, { useRef, useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Send, Check, AlertCircle, Loader2 } from "lucide-react";

const FormularioContato: React.FC = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const form = useRef<HTMLFormElement>(null);

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    setStatus("sending");

    emailjs
      .sendForm(
        "service_8pwnevy",
        "template_bueqi1d",
        form.current,
        "7nsUQEWBczrTywy5f"
      )
      .then(
        (result) => {
          if (result.text === "OK") {
            setStatus("success");
            form.current?.reset();
            setTimeout(() => setStatus("idle"), 4000);
          } else {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 4000);
          }
        },
        (error) => {
          console.error("EmailJS Error:", error.text);
          setStatus("error");
          setTimeout(() => setStatus("idle"), 4000);
        }
      );
  };

  return (
    <div className="w-full lg:w-3/5">
      <form
        ref={form}
        onSubmit={sendEmail}
        className="rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 shadow-xl"
      >
        <h3 className="text-xl font-bold text-white mb-2">
          Envie uma mensagem direta
        </h3>
        <p className="text-xs sm:text-sm text-cool-black-200 mb-6">
          Preencha os campos abaixo para conversar sobre projetos, consultorias ou vagas.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label htmlFor="name" className="block text-xs font-mono text-cool-black-100 mb-1.5">
              Nome Completo *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Seu nome"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-cool-black-200 focus:border-indigo-500/50 focus:bg-white/[0.08] focus:outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-mono text-cool-black-100 mb-1.5">
              E-mail para Resposta *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="seu@email.com"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-cool-black-200 focus:border-indigo-500/50 focus:bg-white/[0.08] focus:outline-none transition-all"
            />
          </div>
        </div>

        <div className="mb-4">
          <label htmlFor="subject" className="block text-xs font-mono text-cool-black-100 mb-1.5">
            Assunto *
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            placeholder="Assunto da mensagem"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-cool-black-200 focus:border-indigo-500/50 focus:bg-white/[0.08] focus:outline-none transition-all"
          />
        </div>

        <div className="mb-6">
          <label htmlFor="message" className="block text-xs font-mono text-cool-black-100 mb-1.5">
            Mensagem *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="Conte mais sobre o projeto ou proposta..."
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-cool-black-200 focus:border-indigo-500/50 focus:bg-white/[0.08] focus:outline-none transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={status === "sending"}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
            status === "sending"
              ? "bg-indigo-600/50 text-white cursor-not-allowed"
              : status === "success"
              ? "bg-emerald-600 text-white"
              : status === "error"
              ? "bg-rose-600 text-white"
              : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 hover:-translate-y-0.5"
          }`}
        >
          {status === "sending" && (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Enviando...</span>
            </>
          )}
          {status === "success" && (
            <>
              <Check size={16} />
              <span>Mensagem Enviada com Sucesso!</span>
            </>
          )}
          {status === "error" && (
            <>
              <AlertCircle size={16} />
              <span>Erro ao enviar. Tente pelo WhatsApp ou E-mail!</span>
            </>
          )}
          {status === "idle" && (
            <>
              <Send size={15} />
              <span>Enviar Mensagem</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default FormularioContato;
