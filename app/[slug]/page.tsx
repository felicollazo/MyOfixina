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

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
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

          <h1 className="font-heading font-extrabold text-2xl sm:text-4xl text-brand-navy tracking-tight leading-tight sm:leading-tight mb-4">
            {solution.title}
          </h1>

          {/* Ficha técnica de validación */}
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-text-secondary py-3 px-4 bg-surface rounded-lg border border-border-subtle">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Dificultad:</span>
              <span>{solution.difficulty}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Tiempo estimado:</span>
              <span>{solution.estimatedTime}</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Entorno objetivo:</span>
              <span className="text-brand-teal-dark font-medium">{solution.testedOn}</span>
            </div>
          </div>
        </header>

        {/* 3. Contexto breve */}
        <div className="text-base sm:text-lg text-text-secondary leading-relaxed mb-6">
          <p>{solution.briefContext}</p>
        </div>

        {/* 4. Bloque prioritario QuickAnswer (La Solución Primero) */}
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

        {/* 5. Advertencias relevantes de integridad de datos */}
        {solution.initialWarning && (
          <Callout
            type={solution.initialWarning.type}
            title={solution.initialWarning.title}
            className="mb-10"
          >
            <p>{solution.initialWarning.content}</p>
          </Callout>
        )}

        {/* 6. Pasos técnicos estructurados */}
        <section className="mt-10 mb-12" aria-labelledby="pasos-heading">
          <div className="border-b border-border-subtle pb-3 mb-6">
            <h2
              id="pasos-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
            >
              Procedimiento paso a paso
            </h2>
            <p className="text-xs text-text-secondary mt-1">
              Sigue las instrucciones en el orden indicado para minimizar cualquier riesgo de pérdida o alteración de datos.
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8">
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
                <ul className="space-y-2 text-sm text-brand-navy/90 list-disc list-inside">
                  {step.instructions.map((inst, i) => (
                    <li key={i} className="leading-relaxed">
                      {inst}
                    </li>
                  ))}
                </ul>

                {step.commandSnippet && (
                  <div className="mt-3">
                    <span className="text-[11px] font-mono text-text-secondary uppercase tracking-wider block mb-1">
                      Comando de consola:
                    </span>
                    <pre className="font-mono text-xs bg-canvas text-brand-navy px-3.5 py-2.5 rounded-lg border border-border-subtle w-fit select-all">
                      <code>{step.commandSnippet}</code>
                    </pre>
                  </div>
                )}
              </StepItem>
            ))}
          </div>
        </section>

        {/* 7. Comprobación final */}
        <section
          className="mb-12 bg-quick-answer-bg/40 border border-brand-teal-dark/30 rounded-xl p-6 sm:p-7"
          aria-labelledby="verificacion-heading"
        >
          <div className="flex items-center gap-2 mb-3">
            <span
              className="w-5 h-5 rounded-full bg-brand-teal-dark text-white flex items-center justify-center text-xs font-bold"
              aria-hidden="true"
            >
              ✓
            </span>
            <h2
              id="verificacion-heading"
              className="font-heading font-bold text-base sm:text-lg text-brand-navy"
            >
              {solution.finalVerification.title}
            </h2>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed mb-4">
            {solution.finalVerification.description}
          </p>
          {solution.finalVerification.checklist && (
            <ul className="space-y-2 text-sm text-brand-navy">
              {solution.finalVerification.checklist.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-brand-teal-dark font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* 8. Fuentes y Referencias Técnicas */}
        {solution.sources && solution.sources.length > 0 && (
          <section
            className="mb-12 pt-6 border-t border-border-subtle"
            aria-labelledby="fuentes-heading"
          >
            <h3
              id="fuentes-heading"
              className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-3"
            >
              Fuentes técnicas y verificación
            </h3>
            <ul className="space-y-2 text-xs text-text-secondary">
              {solution.sources.map((src, i) => (
                <li key={i} className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                  <strong className="text-brand-navy font-semibold">{src.name}:</strong>
                  {src.note && <span>{src.note}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 9. Soluciones relacionadas */}
        {solution.relatedSolutions && solution.relatedSolutions.length > 0 && (
          <section
            className="mt-12 pt-8 border-t border-border-subtle"
            aria-labelledby="relacionadas-heading"
          >
            <h2
              id="relacionadas-heading"
              className="font-heading font-bold text-xl text-brand-navy mb-6"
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
                    <Badge variant="teal" size="sm" className="mb-2">
                      {rel.categoryLabel}
                    </Badge>
                    <CardTitle className="text-base">{rel.title}</CardTitle>
                    <CardDescription className="text-xs">
                      {rel.description}
                    </CardDescription>
                  </div>
                  <CardMeta>
                    <span className="text-brand-teal-dark font-medium">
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
            className="inline-flex items-center gap-2 text-xs font-semibold text-brand-teal-dark hover:underline"
          >
            ← Volver al Centro de Almacenamiento
          </Link>
        </div>
      </article>
    </>
  );
}
