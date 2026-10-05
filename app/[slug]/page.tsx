import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import QuickAnswer from "@/components/content/QuickAnswer";
import Callout from "@/components/content/Callout";
import StepItem from "@/components/content/StepItem";
import Kbd from "@/components/ui/Kbd";
import Badge from "@/components/ui/Badge";
import Card, { CardTitle, CardDescription, CardMeta } from "@/components/ui/Card";
import {
  getSolutionBySlug,
  getAllSolutionSlugs,
} from "@/lib/solutions";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllSolutionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    return {
      title: "Solución no encontrada",
    };
  }

  return {
    title: solution.metaTitle,
    description: solution.metaDescription,
    alternates: {
      canonical: `https://myofixina.com/${solution.slug}`,
    },
    openGraph: {
      title: `${solution.title} | MyOfixina`,
      description: solution.metaDescription,
      url: `https://myofixina.com/${solution.slug}`,
      type: "article",
      locale: "es_ES",
      siteName: "MyOfixina",
    },
  };
}

export default async function SolutionPage({ params }: PageProps) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  // Schema.org Article JSON-LD
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: solution.title,
    description: solution.metaDescription,
    url: `https://myofixina.com/${solution.slug}`,
    dateModified: solution.updatedAt,
    inLanguage: "es-ES",
    publisher: {
      "@type": "Organization",
      name: "MyOfixina",
      url: "https://myofixina.com",
    },
  };

  return (
    <>
      {/* Datos estructurados Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* 1. Migas de pan semánticas */}
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Almacenamiento", href: "/almacenamiento" },
            { label: solution.categoryLabel, href: solution.categoryHref },
            { label: solution.title },
          ]}
        />

        {/* 2. Cabecera y Metadatos de Laboratorio */}
        <header className="mt-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="teal">{solution.categoryLabel}</Badge>
            {solution.isDraft && (
              <Badge variant="warning">Borrador en validación técnica</Badge>
            )}
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] text-brand-navy tracking-tight leading-tight sm:leading-tight mb-4">
            {solution.title}
          </h1>

          {/* Ficha técnica de validación */}
          <div className="flex flex-wrap items-center gap-y-2.5 gap-x-4 text-xs sm:text-sm py-3 px-4 sm:px-5 bg-surface rounded-xl border border-border-subtle shadow-2xs">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Dificultad:</span>
              <span className="text-brand-navy font-medium">{solution.difficulty}</span>
            </div>
            <span className="text-border-subtle select-none">•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Tiempo estimado:</span>
              <span className="text-brand-navy font-medium">{solution.estimatedTime}</span>
            </div>
            <span className="text-border-subtle select-none">•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Entorno objetivo:</span>
              <span className="text-brand-teal-dark font-medium">{solution.testedOn}</span>
            </div>
          </div>
        </header>

        {/* 3. Contexto breve (PROBLEMA) */}
        <div className="text-base sm:text-lg text-brand-navy leading-[1.7] mb-8">
          <p>{solution.briefContext}</p>
        </div>

        {/* 4. Bloque prioritario QuickAnswer (QUÉ ESTÁ PASANDO + QUÉ HACER AHORA) */}
        <section aria-label="Respuesta rápida al problema">
          <QuickAnswer
            whatHappens={solution.quickAnswer.whatHappens}
            whatToDo={solution.quickAnswer.whatToDo}
          >
            {solution.quickAnswer.note && (
              <span>{solution.quickAnswer.note}</span>
            )}
          </QuickAnswer>
        </section>

        {/* 5. Advertencias relevantes de integridad de datos (ADVERTENCIA) */}
        {solution.initialWarning && (
          <Callout
            type={solution.initialWarning.type}
            title={solution.initialWarning.title}
            className="mb-10"
          >
            <p>{solution.initialWarning.content}</p>
          </Callout>
        )}

        {/* 6. Pasos técnicos estructurados (PASOS) */}
        <section className="mt-10 mb-12" aria-labelledby="pasos-heading">
          <div className="border-b border-border-subtle pb-3 mb-6">
            <h2
              id="pasos-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
            >
              Procedimiento paso a paso
            </h2>
            <p className="text-xs sm:text-sm text-brand-navy mt-1">
              Sigue las instrucciones en el orden indicado para minimizar cualquier riesgo de pérdida o alteración de datos.
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
            {solution.steps.map((step, idx) => (
              <StepItem
                key={step.stepNumber}
                stepNumber={step.stepNumber}
                title={step.title}
                description={step.description}
                isLast={idx === solution.steps.length - 1}
                shortcut={
                  step.shortcut ? (
                    <span className="flex items-center gap-1 font-mono">
                      {step.shortcut.split(" + ").map((k, i) => (
                        <span key={i} className="flex items-center gap-1">
                          <Kbd>{k}</Kbd>
                          {i < step.shortcut!.split(" + ").length - 1 && "+"}
                        </span>
                      ))}
                    </span>
                  ) : undefined
                }
                callout={
                  step.callout ? (
                    <Callout
                      type={step.callout.type}
                      title={step.callout.title}
                      className="my-3"
                    >
                      <p>{step.callout.content}</p>
                    </Callout>
                  ) : undefined
                }
              >
                <ul className="space-y-2.5 text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] list-disc list-inside">
                  {step.instructions.map((inst, i) => (
                    <li key={i} className="leading-[1.7]">
                      {inst}
                    </li>
                  ))}
                </ul>

                {step.commandSnippet && (
                  <div className="mt-4">
                    <div className="flex items-center justify-between bg-slate-900 text-slate-200 text-[11px] font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-700">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400 inline-block" />
                        <span>Consola de comandos (CMD / PowerShell)</span>
                      </span>
                      <span className="text-[10px] text-slate-300 normal-case">ejecutar como admin</span>
                    </div>
                    <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-b-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                      <code className="text-emerald-400 font-semibold">{step.commandSnippet}</code>
                    </pre>
                  </div>
                )}
              </StepItem>
            ))}
          </div>
        </section>

        {/* 7. Comprobación final (COMPROBACIÓN) */}
        {(() => {
          const isPersistentIssue = (text: string) =>
            text.toLowerCase().includes("no retira el bloqueo") ||
            text.toLowerCase().includes("fallo de la controladora") ||
            text.toLowerCase().includes("mecanismo de protección");

          const verificationItems =
            solution.finalVerification.checklist?.filter(
              (item) => !isPersistentIssue(item)
            ) || [];
          const persistentItems =
            solution.finalVerification.checklist?.filter((item) =>
              isPersistentIssue(item)
            ) || [];

          return (
            <>
              <section
                className="mb-8 bg-surface border border-brand-teal-dark/30 rounded-2xl p-6 sm:p-8 shadow-xs"
                aria-labelledby="verificacion-heading"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-7 h-7 rounded-full bg-brand-teal-dark text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-2xs"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <h2
                    id="verificacion-heading"
                    className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight"
                  >
                    {solution.finalVerification.title}
                  </h2>
                </div>
                <p className="text-[15px] sm:text-base text-brand-navy leading-[1.65] mb-5">
                  {solution.finalVerification.description}
                </p>
                {verificationItems.length > 0 && (
                  <ul className="space-y-3 text-[15px] sm:text-base text-brand-navy">
                    {verificationItems.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-brand-teal-dark font-bold text-base mt-0.5 shrink-0" aria-hidden="true">✓</span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* 8. Diagnóstico de fallos persistentes (SI NO FUNCIONA) */}
              {persistentItems.length > 0 && (
                <section
                  className="mb-12 bg-amber-50 border border-amber-500/40 rounded-2xl p-6 sm:p-8"
                  aria-labelledby="si-no-funciona-heading"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span
                      className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-2xs"
                      aria-hidden="true"
                    >
                      !
                    </span>
                    <h2
                      id="si-no-funciona-heading"
                      className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight"
                    >
                      ¿Sigue sin funcionar? Diagnóstico de fallos persistentes
                    </h2>
                  </div>
                  <div className="space-y-3 text-[15px] sm:text-base text-brand-navy leading-[1.7]">
                    {persistentItems.map((item, i) => (
                      <p key={i} className="leading-relaxed">
                        {item}
                      </p>
                    ))}
                  </div>
                </section>
              )}
            </>
          );
        })()}

        {/* 9. Fuentes y Referencias Técnicas (FUENTES) */}
        {solution.sources && solution.sources.length > 0 && (
          <section
            className="mb-12 pt-6 border-t border-border-subtle"
            aria-labelledby="fuentes-heading"
          >
            <h3
              id="fuentes-heading"
              className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-3"
            >
              Fuentes técnicas y verificación
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-brand-navy">
              {solution.sources.map((src, i) => (
                <li key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <strong className="text-brand-navy font-semibold">{src.name}:</strong>
                  {src.note && <span className="text-brand-navy font-normal">{src.note}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 10. Soluciones relacionadas */}
        {solution.relatedSolutions && solution.relatedSolutions.length > 0 && (
          <section
            className="mt-12 pt-8 border-t border-border-subtle"
            aria-labelledby="relacionadas-heading"
          >
            <h2
              id="relacionadas-heading"
              className="font-heading font-bold text-xl sm:text-2xl text-brand-navy mb-6 tracking-tight"
            >
              Soluciones y problemas relacionados
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {solution.relatedSolutions.map((rel) => (
                <Card
                  key={rel.slug}
                  href={`/buscar?q=${encodeURIComponent(rel.title)}`}
                  className="flex flex-col justify-between"
                >
                  <div>
                    <Badge variant="teal" size="sm" className="mb-2.5">
                      {rel.categoryLabel}
                    </Badge>
                    <CardTitle className="text-base sm:text-lg">{rel.title}</CardTitle>
                    <CardDescription className="text-xs sm:text-sm">
                      {rel.description}
                    </CardDescription>
                  </div>
                  <CardMeta>
                    <span className="text-brand-teal-dark font-medium text-xs sm:text-sm">
                      Ver solución →
                    </span>
                  </CardMeta>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Enlace de regreso al Hub */}
        <div className="mt-12 text-center">
          <Link
            href="/almacenamiento"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-teal-dark hover:underline"
          >
            ← Volver al Centro de Almacenamiento
          </Link>
        </div>
      </article>
    </>
  );
}
