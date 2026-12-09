import { ArrowUpRight, Github, Lock } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { Reveal, Section, SectionHeader } from "./primitives";

export function Projects() {
  return (
    <Section id="projetos">
      <SectionHeader
        eyebrow="Cena 02 — Projetos"
        title={<>Trabalhos em <span className="text-gradient">capítulos</span>.</>}
        description="Projetos reais, publicados e com acesso público."
      />

      <div className="mt-14 space-y-20 md:space-y-28">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title}>
            <article className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block overflow-hidden rounded-md border border-border ${i % 2 ? "lg:order-2" : ""}`}
                aria-label={`Abrir ${p.title}`}
              >
                <img
                  src={p.image}
                  alt={`Captura do projeto ${p.title}`}
                  loading="lazy"
                  width={1600}
                  height={1000}
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </a>

              <div>
                <div className="font-mono text-sm text-primary">
                  Capítulo {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 text-2xl md:text-3xl">{p.title}</h3>
                <div className="label-mono mt-2">{p.subtitle}</div>

                <dl className="mt-6 space-y-4 text-[14.5px] leading-relaxed">
                  <div>
                    <dt className="label-mono">O problema</dt>
                    <dd className="mt-1 text-muted-foreground">{p.problem}</dd>
                  </div>
                  <div>
                    <dt className="label-mono">O que desenvolvi</dt>
                    <dd className="mt-1 text-muted-foreground">{p.built}</dd>
                  </div>
                </dl>

                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li key={t} className="chip">{t}</li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  {p.demo ? (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md bg-primary px-5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Acessar projeto <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-[13px] text-muted-foreground">
                      <Lock className="h-3.5 w-3.5" />
                      {p.status === "desenvolvimento" ? "Em desenvolvimento" : "Projeto privado"}
                    </span>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border px-4 text-[13px] font-medium"
                    >
                      <Github className="h-3.5 w-3.5" /> Ver código
                    </a>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
