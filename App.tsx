import { useState } from "react";
import { BRAND, CATEGORIES, whatsappLink } from "./config";
import logo from "./logo.png";

const NAV = [
  { href: "#categorias", label: "Categorías" },
  { href: "#novedades", label: "Novedades" },
  { href: "#marca", label: "La marca" },
  { href: "#contacto", label: "Contacto" },
];

const HELLO = "Hola, Boutique Tatiana. Quisiera recibir atención personalizada.";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.3-.5.1-1.2.1-3.7-.9-3.1-1.3-5-4.4-5.2-4.6-.1-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.7-.1 1.4Z" />
    </svg>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Encabezado */}
      <header className="sticky top-0 z-40 border-b border-gold/40 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2">
          <a href="#inicio" className="flex items-center gap-3" aria-label={BRAND.name}>
            <img src={logo} alt="Logotipo de Boutique Tatiana" className="h-12 w-12 rounded-full" />
            <span className="font-display text-xl font-semibold text-wine">{BRAND.name}</span>
          </a>

          <nav className="hidden gap-8 md:flex" aria-label="Principal">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-ink hover:text-wine">
                {n.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="rounded-full border border-wine/40 px-4 py-2 text-sm font-medium text-wine md:hidden"
          >
            {open ? "Cerrar" : "Menú"}
          </button>
        </div>

        {open && (
          <nav id="menu-movil" className="border-t border-gold/40 bg-cream px-4 pb-4 md:hidden" aria-label="Móvil">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="block border-b border-blush py-3 font-display text-xl text-wine"
              >
                {n.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="inicio">
        {/* Banner principal */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blush via-cream to-cream">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-24">
            <div>
              <h1 className="font-display text-5xl font-semibold leading-[1.05] text-wine md:text-7xl">
                Tu estilo, tu esencia, tu elección.
              </h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed">
                Descubre nuestra colección de moda, belleza y accesorios. Encuentra lo que buscas y recibe
                atención personalizada.
              </p>
              <a
                href="#categorias"
                className="mt-8 inline-block rounded-full bg-wine px-8 py-3 text-sm font-semibold tracking-wide text-cream hover:bg-wine/90"
              >
                Explorar colección
              </a>
            </div>
            <div className="flex justify-center">
              {/* Espacio reservado para la fotografía editorial real (se reemplaza en ETAPA 3) */}
              <img
                src={logo}
                alt=""
                className="h-64 w-64 rounded-full shadow-xl ring-1 ring-gold/60 md:h-96 md:w-96"
              />
            </div>
          </div>
        </section>

        {/* Categorías */}
        <section id="categorias" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="font-display text-4xl font-semibold text-wine">Categorías</h2>
          <div className="mt-2 h-px w-16 bg-gold" />
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
            {CATEGORIES.map((c) => (
              <li key={c.id}>
                <a
                  href={whatsappLink(`Hola, Boutique Tatiana. Quisiera ver opciones de ${c.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex aspect-[4/3] items-end rounded-2xl bg-blush p-4 ring-1 ring-rose hover:bg-rose/60"
                >
                  <span className="font-display text-2xl font-semibold text-wine">{c.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm">
            Por ahora cada categoría abre un chat de WhatsApp. En la próxima etapa abrirá el catálogo.
          </p>
        </section>

        {/* Novedades, destacados, promociones */}
        <section id="novedades" className="bg-blush/40">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 md:grid-cols-3">
            {["Nuevos lanzamientos", "Productos destacados", "Promociones"].map((t) => (
              <div key={t} className="rounded-2xl border border-gold/50 bg-cream p-6">
                <h2 className="font-display text-3xl font-semibold text-wine">{t}</h2>
                <p className="mt-3 text-sm leading-relaxed">
                  Aún no hay productos publicados. Aquí aparecerán cuando la boutique los agregue desde su panel.
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Marca */}
        <section id="marca" className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="font-display text-4xl font-semibold text-wine">Boutique Tatiana</h2>
          <div className="mx-auto mt-2 h-px w-16 bg-gold" />
          <p className="mt-6 text-lg leading-relaxed">
            {BRAND.tagline}. Una boutique que te atiende de forma cercana y personalizada, para que encuentres
            lo que va con tu estilo.
          </p>
        </section>

        {/* Contacto */}
        <section id="contacto" className="bg-wine text-cream">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center">
            <h2 className="font-display text-4xl font-semibold">Escríbenos</h2>
            <p className="mt-4 text-lg">Atendemos por WhatsApp: {BRAND.whatsappDisplay}</p>
            <a
              href={whatsappLink(HELLO)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-3 text-sm font-semibold text-wine hover:bg-blush"
            >
              <WhatsAppIcon /> Chatear por WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="px-4 py-6 text-center text-sm">
        © {new Date().getFullYear()} {BRAND.name}
      </footer>

      {/* Botón flotante */}
      <a
        href={whatsappLink(HELLO)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}
