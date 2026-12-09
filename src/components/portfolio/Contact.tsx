import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { SOCIAL } from "@/data/portfolio";
import { Reveal, Section } from "./primitives";

const CHANNELS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SOCIAL.whatsappLabel,
    href: SOCIAL.whatsapp,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: SOCIAL.linkedinLabel,
    href: SOCIAL.linkedin,
  },
  { icon: Github, label: "GitHub", value: SOCIAL.githubLabel, href: SOCIAL.github },
  {
    icon: Mail,
    label: "E-mail",
    value: SOCIAL.email,
    href: `mailto:${SOCIAL.email}`,
  },
];

export function Contact() {
  const [form, setForm] = useState({ nome: "", email: "", assunto: "", mensagem: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nome.trim() || !form.email.trim() || !form.mensagem.trim()) {
      setError("Preencha nome, e-mail e mensagem.");
      return;
    }
    setError("");
    setSending(true);

    const texto =
      `Olá, Joabe! Meu nome é ${form.nome}.\n` +
      `E-mail: ${form.email}\n` +
      (form.assunto ? `Assunto: ${form.assunto}\n\n` : "\n") +
      form.mensagem;

    const a = document.createElement("a");
    a.href = `${SOCIAL.whatsapp}?text=${encodeURIComponent(texto)}`;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.setTimeout(() => setSending(false), 900);
  };

  const inputClass =
    "w-full rounded-xl border border-border bg-secondary/40 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-[color-mix(in_oklab,var(--brand)_60%,transparent)] focus:ring-2 focus:ring-[color-mix(in_oklab,var(--brand)_25%,transparent)]";

  return (
    <Section id="contato">
      {/* The trajectory's blue line runs through this final scene and ends at the headline */}
      <div className="relative pl-6 md:pl-8">
        <span
          aria-hidden
          className="absolute left-0 -top-20 bottom-3 w-px md:left-2 md:-top-28"
          style={{
            background:
              "linear-gradient(180deg, transparent, color-mix(in oklab, var(--brand) 80%, transparent))",
          }}
        />
        <span
          aria-hidden
          className="absolute bottom-2 -left-[3px] h-[7px] w-[7px] rounded-full md:left-[5px]"
          style={{ background: "var(--brand)", boxShadow: "0 0 14px var(--brand)" }}
        />
        <span className="label-mono">Cena final · Contato</span>
        <h2 className="mt-4 max-w-3xl text-3xl leading-[1.1] md:text-5xl">
          Vamos conversar sobre o próximo projeto?
        </h2>
      </div>
      <nav aria-label="Contato direto" className="mt-8 flex flex-wrap gap-3">
        <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-secondary/60 px-4 text-sm hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]">
          <Linkedin className="h-4 w-4" /> LinkedIn
        </a>
        <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-secondary/60 px-4 text-sm hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]">
          <Github className="h-4 w-4" /> GitHub
        </a>
        <a href={`mailto:${SOCIAL.email}`} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border bg-secondary/60 px-4 text-sm hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]">
          <Mail className="h-4 w-4" /> {SOCIAL.email}
        </a>
      </nav>

      <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <Reveal>
          <form onSubmit={handleSubmit} className="panel p-6 md:p-8" noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Nome" htmlFor="c-nome">
                <input
                  id="c-nome"
                  type="text"
                  autoComplete="name"
                  value={form.nome}
                  onChange={(e) => setForm((f) => ({ ...f, nome: e.target.value }))}
                  className={inputClass}
                  placeholder="Seu nome"
                />
              </Field>
              <Field label="E-mail" htmlFor="c-email">
                <input
                  id="c-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className={inputClass}
                  placeholder="voce@email.com"
                />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Assunto" htmlFor="c-assunto">
                <input
                  id="c-assunto"
                  type="text"
                  value={form.assunto}
                  onChange={(e) => setForm((f) => ({ ...f, assunto: e.target.value }))}
                  className={inputClass}
                  placeholder="Como posso ajudar?"
                />
              </Field>
            </div>
            <div className="mt-5">
              <Field label="Mensagem" htmlFor="c-mensagem">
                <textarea
                  id="c-mensagem"
                  rows={5}
                  value={form.mensagem}
                  onChange={(e) => setForm((f) => ({ ...f, mensagem: e.target.value }))}
                  className={`${inputClass} resize-none`}
                  placeholder="Descreva seu projeto ou oportunidade..."
                />
              </Field>
            </div>

            <p aria-live="polite" className="mt-4 min-h-5 font-mono text-[11px] text-destructive">
              {error}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-70"
                style={{
                  background: "linear-gradient(100deg, var(--brand), var(--violet))",
                }}
              >
                {sending ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Abrindo WhatsApp
                  </>
                ) : (
                  <>
                    Enviar mensagem
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
              <p className="label-mono">O WhatsApp abrirá com a mensagem preenchida</p>
            </div>
          </form>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid content-start gap-4">
            {CHANNELS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="panel panel-hover group flex items-center justify-between gap-4 p-5"
              >
                <span className="flex min-w-0 items-center gap-4">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border"
                    style={{
                      background: "color-mix(in oklab, var(--brand) 14%, transparent)",
                    }}
                  >
                    <c.icon className="h-4 w-4" style={{ color: "var(--cyan)" }} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="label-mono block">{c.label}</span>
                    <span className="mt-1 block truncate text-sm">{c.value}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label-mono mb-2 block">
        {label}
      </label>
      {children}
    </div>
  );
}
