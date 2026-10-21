import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/content/Breadcrumbs";

export const metadata: Metadata = {
  title: "Sobre MyOfixina — Por qué existimos y cómo te ayudamos",
  description:
    "En MyOfixina te ayudamos a entender qué le ocurre a tu ordenador y cómo solucionarlo con guías claras, pasos seguros y sin programas milagro.",
  alternates: {
    canonical: "https://myofixina.com/sobre-nosotros",
  },
};

export default function SobreNosotrosPage() {
  return (
    <div className="w-full bg-[#0B1220] text-slate-100 min-h-screen py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            { label: "Sobre nosotros" },
          ]}
        />

        {/* Cabecera Editorial */}
        <header className="mt-6 mb-10">
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 inline-block mb-3">
            Nuestra Misión
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Ayudar a que tu ordenador funcione como debe
          </h1>
          <p className="font-body text-lg sm:text-xl text-slate-300 leading-relaxed max-w-3xl">
            En MyOfixina queremos ayudarte a entender qué le ocurre a tu PC y qué
            puedes hacer para solucionarlo. Encontrarás guías paso a paso, explicaciones
            claras y recomendaciones prácticas para mejorar tu equipo y resolver
            problemas cotidianos sin caer en programas engañosos ni gastar dinero innecesariamente.
          </p>
        </header>

        {/* Contenido principal en bloques estructurados */}
        <div className="space-y-8 text-slate-200">
          {/* Bloque 1: Qué es y a quién queremos ayudar */}
          <section className="bg-[#111827] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-white mb-3">
              ¿Qué es MyOfixina y a quién va dirigido?
            </h2>
            <div className="font-body text-base sm:text-lg leading-[1.7] space-y-4 text-slate-300">
              <p>
                MyOfixina es una web pensada para cualquier persona que se encuentre
                con un ordenador que va lento, un mensaje de error desconcertante o un
                juego que da tirones y no sepa por dónde empezar.
              </p>
              <p>
                La informática suele explicarse de dos formas poco útiles: o con un
                lenguaje tan técnico e impersonal que resulta incomprensible, o mediante
                recetas mágicas que te piden instalar programas sospechosos prometiendo
                solucionarlo todo con un solo clic.
              </p>
              <p>
                Nosotros apostamos por un camino diferente: el del informático paciente
                que te explica con sencillez qué está pasando, te enseña a comprobarlo
                tú mismo y te guía para corregirlo de forma segura.
              </p>
            </div>
          </section>

          {/* Bloque 2: Qué problemas puedes resolver aquí */}
          <section className="bg-[#111827] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-white mb-3">
              ¿Qué problemas te ayudamos a resolver?
            </h2>
            <p className="font-body text-base sm:text-lg leading-[1.7] text-slate-300 mb-6">
              Nos centramos en las dificultades reales que surgen al utilizar un ordenador a diario:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h3 className="font-headline text-base font-bold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Rendimiento y fluidez
                </h3>
                <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                  Qué hacer cuando el equipo tarda demasiado en arrancar, se congela al abrir aplicaciones o responde con lentitud tras años de uso.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h3 className="font-headline text-base font-bold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Errores de Windows y almacenamiento
                </h3>
                <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                  Soluciones para memorias USB en modo solo lectura, discos saturados al 100%, problemas con particiones o fallos tras actualizaciones.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h3 className="font-headline text-base font-bold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Experiencia en juegos
                </h3>
                <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                  Ajustes sensatos para estabilizar los fotogramas, reducir tirones repentinos y configurar tus juegos sin estropear la calidad visual.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
                <h3 className="font-headline text-base font-bold text-white mb-1 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  Temperatura, ruido y mantenimiento
                </h3>
                <p className="font-body text-sm sm:text-base text-slate-300 leading-relaxed">
                  Entender por qué los ventiladores se aceleran, cómo afecta el polvo a la velocidad del procesador y cómo ventilar el equipo correctamente.
                </p>
              </div>
            </div>
          </section>

          {/* Bloque 3: Cómo planteamos las guías y qué esperar */}
          <section className="bg-[#111827] rounded-2xl border border-slate-800 p-6 sm:p-8 shadow-xl">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-white mb-3">
              Cómo están planteadas nuestras guías
            </h2>
            <div className="font-body text-base sm:text-lg leading-[1.7] space-y-4 text-slate-300">
              <p>
                Cada tutorial que publicamos se rige por unos principios sencillos pero muy estrictos:
              </p>
              <ul className="space-y-4 pl-1">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <strong className="font-semibold text-white">Herramientas nativas y gratuitas:</strong>{" "}
                    Priorizamos siempre las funciones integradas en el sistema operativo. Si sugerimos alguna herramienta externa, será siempre de fuentes oficiales y de probada reputación técnica.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <strong className="font-semibold text-white">Pasos reversibles y seguros:</strong>{" "}
                    Te avisamos antes de cualquier acción que pueda alterar tu configuración y te indicamos exactamente cómo volver al estado anterior si el cambio no te convence.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <strong className="font-semibold text-white">Comprobación del resultado:</strong>{" "}
                    No te decimos que algo «funciona mágicamente». Te explicamos qué debes mirar o cómo medir para saber con certeza si la solución ha surtido efecto en tu ordenador.
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    4
                  </span>
                  <div>
                    <strong className="font-semibold text-white">Honestidad técnica:</strong>{" "}
                    Si un componente antiguo tiene una limitación física que ningún ajuste de software puede solucionar, te lo diremos claramente para que no pierdas horas probando trucos inútiles.
                  </div>
                </li>
              </ul>
            </div>
          </section>

          {/* Bloque 4: Compromiso de confianza */}
          <section className="bg-gradient-to-br from-[#111827] via-[#172033] to-[#0B1220] text-white rounded-2xl border border-emerald-500/40 p-6 sm:p-8 shadow-2xl">
            <h2 className="font-headline text-xl sm:text-2xl font-bold text-white mb-2">
              Nuestro compromiso contigo
            </h2>
            <p className="font-body text-base text-slate-300 leading-relaxed mb-6 max-w-2xl">
              En MyOfixina no encontrarás descargas dudosas, optimizadores milagro que
              estropean el registro ni afirmaciones exageradas. Nuestro único objetivo es
              que aprendas a cuidar y aprovechar tu equipo con tranquilidad y criterio.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-headline text-sm font-bold transition-all duration-200 shadow-lg shadow-emerald-950/50"
              >
                Ver guía: Mejorar un PC antiguo
              </Link>
              <Link
                href="/contacto"
                className="px-6 py-3 rounded-xl border border-slate-700 bg-slate-900/60 text-slate-200 font-headline text-sm font-semibold hover:bg-slate-800 hover:text-white transition-colors"
              >
                Contactar con nosotros
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
