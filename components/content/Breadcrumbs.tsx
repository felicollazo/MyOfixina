import Link from "next/link";
import React from "react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  includeJsonLd?: boolean;
  className?: string;
}

/**
 * Componente Breadcrumbs accesible y preparado para datos estructurados Schema.org.
 * Estructura semántica nav > ol > li con aria-current="page" en el elemento activo.
 */
export default function Breadcrumbs({
  items,
  includeJsonLd = true,
  className = "",
}: BreadcrumbsProps) {
  // Siempre asegurar 'Inicio' al principio si no está incluido
  const allItems: BreadcrumbItem[] =
    items[0]?.href === "/" ? items : [{ label: "Inicio", href: "/" }, ...items];

  // Generación de schema JSON-LD para SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: allItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `https://myofixina.com${item.href}` } : {}),
    })),
  };

  return (
    <>
      {includeJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      <nav
        aria-label="Migas de pan"
        className={`flex items-center text-xs sm:text-sm text-on-surface-variant my-4 ${className}`.trim()}
      >
        <ol className="flex items-center flex-wrap gap-1.5 list-none m-0 p-0">
          {allItems.map((item, index) => {
            const isLast = index === allItems.length - 1;

            return (
              <li key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                {isLast || !item.href ? (
                  <span
                    aria-current="page"
                    className="font-bold text-primary truncate max-w-[220px] sm:max-w-md"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="font-medium text-on-surface-variant hover:text-primary hover:underline transition-colors"
                  >
                    {item.label}
                  </Link>
                )}

                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="text-border-subtle select-none"
                  >
                    /
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
