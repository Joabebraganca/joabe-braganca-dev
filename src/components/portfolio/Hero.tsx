import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import fotoAsset from "@/assets/joabe-foto.png.asset.json";
import curriculoAsset from "@/assets/curriculo.pdf.asset.json";
import { SOCIAL } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Brasília 2099 backdrop — static on mobile, light rain on larger screens */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-city" />
        <div className="absolute inset-0 hidden rain md:block" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-background" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-6 md:pb-28 md:pt-24 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="">
            <span className="label-mono">Cena 01 · Abertura — Brasília, DF</span>

            <h1 className="mt-5 text-[2.7rem] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.6rem]">
              Joabe Bragança
            </h1>

            <p className="mt-4 text-lg text-foreground/90 sm:text-xl">
              Desenvolvedor Full Stack <span className="text-muted-foreground">|</span> Analista de Sistemas
            </p>

            <p className="mt-3 flex items-center gap-2 font-mono text-[12px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />
              Atualmente no Grupo Voetur
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projetos"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Ver projetos
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={curriculoAsset.url}
                download="Joabe_Pereira_Braganca_2026.pdf"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-border bg-secondary/60 px-6 text-sm font-medium transition-colors hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)]"
              >
                <Download className="h-4 w-4" /> Baixar currículo
              </a>
            </div>

            <div className="mt-6 flex gap-2">
              <IconLink href={SOCIAL.linkedin} label="LinkedIn"><Linkedin className="h-4 w-4" /></IconLink>
              <IconLink href={SOCIAL.github} label="GitHub"><Github className="h-4 w-4" /></IconLink>
              <IconLink href={`mailto:${SOCIAL.email}`} label="E-mail" external={false}><Mail className="h-4 w-4" /></IconLink>
            </div>
          </div>

          {/* Portrait: blue side light, discreet magenta reflection, one light sweep on entry */}
          <figure className="light-sweep relative mx-auto w-full max-w-[19rem] overflow-hidden rounded-md border border-border sm:max-w-sm">
            <img
              src={fotoAsset.url}
              alt="Retrato de Joabe Bragança"
              width={800}
              height={1000}
              fetchPriority="high"
              className="aspect-[4/5] w-full object-cover"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 mix-blend-screen"
              style={{
                background:
                  "linear-gradient(90deg, color-mix(in oklab, var(--brand) 38%, transparent), transparent 45%), linear-gradient(270deg, color-mix(in oklab, var(--magenta) 16%, transparent), transparent 30%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, transparent 55%, color-mix(in oklab, var(--background) 90%, transparent))",
              }}
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function IconLink({
  href,
  label,
  children,
  external = true,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={label}
      title={label}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-[color-mix(in_oklab,var(--brand)_60%,transparent)] hover:text-foreground"
    >
      {children}
    </a>
  );
}
