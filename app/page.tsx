import Link from "next/link";
import Image from "next/image";
import HeroV2 from "@/components/home/HeroV2";
import FloatingTechBackground from "@/components/ui/FloatingTechBackground";
import { IconArrowRight, IconCheck, IconShieldCheck } from "@/components/ui/Icons";

/**
 * Catálogo de artículos publicados reales en MyOfixina.
 * Arquitectura modular preparada para incorporar futuros artículos de forma inmediata.
 */
interface PublishedArticleItem {
  slug: string;
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

const PUBLISHED_ARTICLES: PublishedArticleItem[] = [
  {
    slug: "mejorar-pc-antiguo-sin-gastar-dinero",
    title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
    description:
      "Cuatro pasos directos para acelerar el arranque, desactivar programas innecesarios y liberar espacio en Windows sin pagar nada.",
    href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
    image: "/images/card-pc-antiguo.jpg",
    imageAlt: "Ilustración de componentes de PC y placa base con trazado de telemetría de optimización",
  },
  {
    slug: "mas-fps-pc-gama-baja",
    title: "Cómo conseguir más FPS en un PC de gama baja: qué ajustes tocar y cuáles no",
    description:
      "Guía práctica de Windows 11: aplicaciones de inicio, plan de energía, limpieza de disco, controladores oficiales y qué ajustes evitar.",
    href: "/rendimiento/mas-fps-pc-gama-baja",
    image: "/images/card-mas-fps.svg",
    imageAlt: "Tarjeta editorial de MyOfixina: Guía de optimización práctica de Windows 11 para videojuegos",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-[#0B1220] text-white min-h-screen relative overflow-hidden">
      {/* Ilustraciones tecnológicas lineales flotantes en contorno verde esmeralda */}
      <FloatingTechBackground />

      {/* Luces ambientales lentas y discretas de fondo tecnológico */}
      <div
        className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none anim-ambient-glow"
        aria-hidden="true"
      />
      <div
        className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-[10%] left-[-5%] w-[600px] h-[600px] bg-emerald-500/8 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      {/* =========================================================================
          1. HERO PRINCIPAL CENTRADO (V2)
          «Haz que tu PC vaya mejor, sin gastar de más.»
         ========================================================================= */}
      <HeroV2 />

      {/* =========================================================================
          2. ARTÍCULOS PUBLICADOS EN CUADRÍCULA
          Estructura estricta: Imagen, Título, Descripción breve y Enlace de lectura.
          (Tarjetas y composición mantenidas 100% intactas)
         ========================================================================= */}
      <section id="articulos" className="w-full py-16 sm:py-20 relative bg-slate-900/30 border-y border-slate-800/80 backdrop-blur-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block mb-1 font-mono">
                Publicaciones MyOfixina
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Artículos y guías paso a paso
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-sm sm:text-right">
              Instrucciones directas, seguras y comprobadas en bancos de pruebas reales.
            </p>
          </div>

          {/* Cuadrícula de tarjetas — diseño y composición originales intactos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PUBLISHED_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs hover:shadow-xl hover:border-emerald-300 transition-all duration-300 hover:-translate-y-1"
              >
                {/* 1. Imagen relevante */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Contenido limpio */}
                <div className="p-6 flex flex-col flex-1 justify-between gap-4">
                  <div className="space-y-2">
                    {/* 2. Título del artículo */}
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                      <Link href={article.href}>
                        {article.title}
                      </Link>
                    </h3>

                    {/* 3. Descripción de una o dos frases */}
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {article.description}
                    </p>
                  </div>

                  {/* 4. Enlace claro para leerlo */}
                  <div className="pt-3 border-t border-slate-100">
                    <Link
                      href={article.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 group-hover:text-emerald-700 transition-colors group-hover:translate-x-1 duration-200"
                    >
                      <span>Leer artículo</span>
                      <IconArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. ACCESO AL RECONOCIMIENTO DEL ORDENADOR (V2)
          «Reconoce tu PC y descubre cómo mejorarlo.»
         ========================================================================= */}
      <section className="w-full py-16 sm:py-24 relative bg-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 text-white p-8 sm:p-12 shadow-2xl border border-slate-700/80">
            {/* Detalles luminosos de fondo */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="font-semibold tracking-wider uppercase">Diagnóstico interactivo</span>
              </div>

              {/* Titular exacto con contraste garantizado en cualquier fondo */}
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-sm">
                Reconoce tu PC y descubre cómo mejorarlo.
              </h2>

              {/* Descripción breve exacta */}
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Responde a unas preguntas sobre tu equipo y obtén un diagnóstico orientativo con recomendaciones adaptadas a tus necesidades.
              </p>

              {/* Puntos de confianza del test */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full pt-2 text-xs font-mono text-slate-300">
                <div className="flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-800/70 border border-slate-700/70">
                  <IconCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>12 preguntas</span>
                </div>
                <div className="flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-800/70 border border-slate-700/70">
                  <IconCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sin instalaciones</span>
                </div>
                <div className="flex items-center justify-center gap-2 p-2 rounded-xl bg-slate-800/70 border border-slate-700/70">
                  <IconShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>100% privado en tu navegador</span>
                </div>
              </div>

              {/* Botón claro para comenzar hacia /pc-setup */}
              <div className="pt-4">
                <Link
                  href="/pc-setup"
                  className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base transition-all duration-200 shadow-xl shadow-emerald-950/50 hover:shadow-emerald-600/30 active:scale-98 gap-3 group"
                >
                  <span>Comenzar reconocimiento</span>
                  <IconArrowRight className="w-5 h-5 text-emerald-100 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
