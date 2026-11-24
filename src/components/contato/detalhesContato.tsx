import React, { useState } from "react";
import { MapPin, Mail, MessageCircle, Check, Copy, ExternalLink } from "lucide-react";

const Detalhes: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "romuloviana.dev@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="w-full lg:w-2/5 flex flex-col justify-between">
      <div className="rounded-2xl border border-white/10 bg-[#12121a] p-6 sm:p-8 h-full flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-white mb-2">
            Canais Diretos
          </h3>
          <p className="text-xs sm:text-sm text-cool-black-200 mb-6">
            Prefere uma conversa rápida? Estou sempre disponível no WhatsApp ou por e-mail.
          </p>

          <div className="space-y-4">
            {/* E-mail Card */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="block text-[11px] font-mono text-cool-black-200">E-mail</span>
                  <span className="text-sm font-semibold text-white">{email}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-cool-black-100 hover:text-white transition-colors"
                title="Copiar e-mail"
              >
                {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
              </button>
            </div>

            {/* Localização Card */}
            <div className="p-4 rounded-xl border border-white/5 bg-white/[0.02] flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <MapPin size={18} />
              </div>
              <div>
                <span className="block text-[11px] font-mono text-cool-black-200">Localização</span>
                <span className="text-sm font-semibold text-white">São Luís, Maranhão, Brasil</span>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/5598982182264?text=Ol%C3%A1%20R%C3%B4mulo%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%21"
              target="_blank"
              rel="noreferrer"
              className="p-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 flex items-center justify-between transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                  <MessageCircle size={18} />
                </div>
                <div>
                  <span className="block text-[11px] font-mono text-emerald-300">Resposta Rápida</span>
                  <span className="text-sm font-semibold text-white">Falar pelo WhatsApp</span>
                </div>
              </div>
              <ExternalLink size={16} className="text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5">
          <p className="text-xs text-cool-black-200 leading-relaxed font-mono">
            🟢 Status: Respostas tipicamente em menos de 24 horas em dias úteis.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Detalhes;
