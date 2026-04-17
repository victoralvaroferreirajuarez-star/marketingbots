"use client";

import Link from "next/link";
import { Motion } from "@/components/motion";

const FEATURES = [
  {
    title: "Crecimiento Real",
    description: "No métricas vanity. Resultados que impactan tu negocio de verdad.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
      </svg>
    ),
  },
  {
    title: "Precios Transparentes",
    description: "Desde $1 USD. Sin letras pequeñas ni costos ocultos. Paga solo lo que necesitas.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Entrega Rápida",
    description: "Pedidos procesados en minutos, no días. Tu crecimiento comienza ahora.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    title: "Soporte 24/7",
    description: "Equipo disponible cuando más lo necesitas. Siempre hay alguien para ayudarte.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
];

const InstagramIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const TikTokIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const YouTubeIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const HeartIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
  </svg>
);

const PlayIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z"/>
  </svg>
);

const ShareIcon = () => (
  <svg className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z"/>
  </svg>
);

const SERVICES = [
  { name: "Seguidores Instagram", icon: <InstagramIcon />, color: "hover:text-pink-600" },
  { name: "Likes en fotos y videos", icon: <HeartIcon />, color: "hover:text-pink-500" },
  { name: "Views TikTok", icon: <PlayIcon />, color: "hover:text-cyan-500" },
  { name: "Seguidores TikTok", icon: <TikTokIcon />, color: "hover:text-cyan-400" },
  { name: "Seguidores Twitter/X", icon: <TwitterIcon />, color: "hover:text-blue-400" },
  { name: "Suscriptores YouTube", icon: <YouTubeIcon />, color: "hover:text-red-500" },
  { name: "Likes en TikTok", icon: <HeartIcon />, color: "hover:text-pink-500" },
  { name: "Compartidos", icon: <ShareIcon />, color: "hover:text-blue-500" },
];

const STATS = [
  { value: "10K+", label: "Clientes satisfechos" },
  { value: "99.9%", label: "Tasa de entrega" },
  { value: "24/7", label: "Soporte disponible" },
  { value: "<5min", label: "Tiempo de entrega" },
];

const TESTIMONIALS = [
  {
    name: "María García",
    role: "Creadora de contenido",
    text: "Increíble servicio. Mis seguidores crecieron de forma orgánica y real.",
    avatar: "MG",
  },
  {
    name: "Carlos Ruiz",
    role: "Emprendedor digital",
    text: "La mejor inversión para mi marca. Rápido, seguro y efectivo.",
    avatar: "CR",
  },
  {
    name: "Ana Martínez",
    role: "Influencer",
    text: "Mis métricas mejoraron dramáticamente. 100% recomendado.",
    avatar: "AM",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-100 via-white to-white" />
          <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-blue-100/40 via-purple-100/30 to-transparent blur-3xl" />
          <div className="absolute bottom-0 left-0 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-purple-100/30 via-blue-100/20 to-transparent blur-3xl" />
          <div className="absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-blue-50/50 via-purple-50/30 to-transparent blur-3xl opacity-50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-32">
          <div className="text-center">
            <Motion delay={100} duration={600}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neutral-200/60 bg-white/80 px-4 py-1.5 text-sm font-medium text-neutral-700 shadow-sm backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                Más de 10,000 pedidos completados
              </div>
            </Motion>

            <Motion delay={200} duration={700}>
              <h1 className="text-5xl font-bold leading-tight tracking-tight text-neutral-950 md:text-6xl lg:text-7xl">
                Haz crecer tu
                <span className="bg-gradient-to-r from-neutral-900 via-neutral-700 to-neutral-900 bg-clip-text text-transparent">
                  {" "}audiencia
                </span>
                <br />de forma segura
              </h1>
            </Motion>

            <Motion delay={300} duration={700}>
              <p className="mx-auto mt-8 max-w-2xl text-lg text-neutral-600 md:text-xl">
                Servicios de marketing para redes sociales con entrega garantizada, 
                precios transparentes y soporte 24/7. Tu crecimiento comienza hoy.
              </p>
            </Motion>

            <Motion delay={400} duration={600}>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/packages"
                  className="group inline-flex h-14 items-center justify-center rounded-2xl bg-neutral-950 px-8 text-base font-semibold text-white shadow-xl shadow-neutral-950/20 transition-all duration-300 hover:bg-neutral-800 hover:shadow-2xl hover:shadow-neutral-950/30 hover:-translate-y-1 active:translate-y-0"
                >
                  Ver paquetes
                  <svg className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex h-14 items-center justify-center rounded-2xl border border-neutral-200 bg-white px-8 text-base font-semibold text-neutral-950 shadow-lg transition-all duration-300 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
                >
                  Explorar servicios
                </Link>
              </div>
            </Motion>

            <Motion delay={500} duration={600}>
              <p className="mt-8 text-sm text-neutral-500">
                No se requiere tarjeta de crédito · Configuración en 30 segundos
              </p>
            </Motion>
          </div>

          <Motion delay={300} duration={800} direction="up">
            <div className="relative mx-auto mt-20 max-w-5xl">
              <div className="relative overflow-hidden rounded-3xl border border-neutral-200/50 bg-white/80 shadow-2xl shadow-neutral-950/10 backdrop-blur-xl">
                <div className="flex items-center gap-2 border-b border-neutral-100 bg-neutral-50/50 px-4 py-3">
                  <div className="flex gap-2">
                    <div className="h-3 w-3 rounded-full bg-red-400" />
                    <div className="h-3 w-3 rounded-full bg-yellow-400" />
                    <div className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 text-center text-xs font-medium text-neutral-400">
                    kynto.com/dashboard
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4 p-8">
                  {SERVICES.map((service, i) => (
                    <div
                      key={service.name}
                      className={`group flex flex-col items-center rounded-2xl border border-neutral-100 bg-gradient-to-b from-white to-neutral-50 p-6 text-center text-neutral-600 transition-all duration-300 hover:border-neutral-200 hover:shadow-lg hover:-translate-y-1 ${service.color}`}
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      <div className="mb-3 transition-transform duration-300 group-hover:scale-110">
                        {service.icon}
                      </div>
                      <span className="text-xs font-medium">{service.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Motion>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-neutral-400">
            <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
            <div className="h-8 w-5 rounded-full border-2 border-neutral-300 p-1">
              <div className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-100 bg-neutral-50/50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            {STATS.map((stat, i) => (
              <Motion
                key={stat.label}
                delay={i * 100}
                duration={500}
                className="text-center"
              >
                <div className="text-4xl font-bold tracking-tight text-neutral-950 md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm font-medium text-neutral-500">{stat.label}</div>
              </Motion>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <Motion>
              <span className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
                Características
              </span>
            </Motion>
            <Motion delay={100}>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl lg:text-5xl">
                Todo lo que necesitas
              </h2>
            </Motion>
            <Motion delay={200}>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-600">
                Herramientas poderosas diseñadas para hacer crecer tu presencia en redes sociales
              </p>
            </Motion>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <Motion
                key={feature.title}
                delay={i * 100}
                duration={500}
                className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:border-neutral-300 hover:shadow-xl hover:-translate-y-2"
              >
                <div className="absolute top-0 right-0 h-32 w-32 -translate-y-1/2 translate-x-1/2 rounded-full bg-gradient-to-br from-neutral-100 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-neutral-900 to-neutral-700 text-white shadow-lg shadow-neutral-950/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl">
                    {feature.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-neutral-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              </Motion>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-neutral-50 to-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <Motion>
              <span className="text-sm font-semibold uppercase tracking-widest text-neutral-400">
                Testimonios
              </span>
            </Motion>
            <Motion delay={100}>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">
                Lo que dicen nuestros clientes
              </h2>
            </Motion>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((testimonial, i) => (
              <Motion
                key={testimonial.name}
                delay={i * 100}
                duration={500}
                className="rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 text-neutral-700">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-neutral-900 to-neutral-700 text-sm font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-950">{testimonial.name}</div>
                    <div className="text-sm text-neutral-500">{testimonial.role}</div>
                  </div>
                </div>
              </Motion>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-900 via-neutral-900 to-neutral-950" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <Motion>
              <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                ¿Listo para comenzar?
              </h2>
            </Motion>
            <Motion delay={100}>
              <p className="mt-4 max-w-2xl text-lg text-neutral-300">
                Únete a miles de creadores y marcas que ya están creciendo con Kynto
              </p>
            </Motion>
            <Motion delay={200}>
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
                <Link
                  href="/packages"
                  className="group inline-flex h-14 items-center justify-center rounded-2xl bg-white px-8 text-base font-semibold text-neutral-950 shadow-xl transition-all duration-300 hover:bg-neutral-100 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
                >
                  Ver paquetes
                  <svg className="ml-2 h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="group inline-flex h-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20 hover:-translate-y-1 active:translate-y-0"
                >
                  Contactar ventas
                </Link>
              </div>
            </Motion>
          </div>
        </div>
      </section>
    </div>
  );
}
