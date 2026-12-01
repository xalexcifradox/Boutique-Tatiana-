import { useEffect, useMemo, useState } from "react";
import { supabase, type Category, type Product } from "./supabase";
import { whatsappLink } from "./config";

export type Tag = "" | "is_new" | "is_featured" | "is_promo";

type Props = {
  category: string;
  setCategory: (c: string) => void;
  tag: Tag;
  setTag: (t: Tag) => void;
};

const TAGS: { id: Tag; label: string }[] = [
  { id: "", label: "Todo" },
  { id: "is_new", label: "Nuevos lanzamientos" },
  { id: "is_featured", label: "Destacados" },
  { id: "is_promo", label: "Promociones" },
];

const money = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0,
});

function mainImage(p: Product): string | null {
  const imgs = [...p.product_images].sort((a, b) => a.position - b.position);
  return (imgs.find((i) => i.is_primary) ?? imgs[0])?.url ?? null;
}

export default function Catalog({ category, setCategory, tag, setTag }: Props) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [size, setSize] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  async function load() {
    setLoading(true);
    setError("");
    const [prods, cats] = await Promise.all([
      supabase
        .from("products")
        .select("*, product_images(url, position, is_primary)")
        .eq("status", "published")
        .order("created_at", { ascending: false }),
      supabase.from("categories").select("id, name").order("position"),
    ]);
    if (prods.error || cats.error) {
      setError("No pudimos cargar el catálogo. Revisa tu conexión e intenta de nuevo.");
    } else {
      setProducts((prods.data ?? []) as Product[]);
      setCategories((cats.data ?? []) as Category[]);
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const allSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))).sort(),
    [products]
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const max = maxPrice ? Number(maxPrice) : null;
    return products.filter((p) => {
      if (category && p.category_id !== category) return false;
      if (tag && !p[tag]) return false;
      if (size && !p.sizes.includes(size)) return false;
      if (max !== null && p.price > max) return false;
      if (onlyAvailable && p.sold_out) return false;
      if (q && !`${p.name} ${p.description ?? ""} ${p.reference ?? ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, category, tag, size, maxPrice, onlyAvailable, query]);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm ${
      active ? "border-wine bg-wine text-cream" : "border-rose bg-cream text-ink"
    }`;

  return (
    <section id="catalogo" className="mx-auto max-w-6xl px-4 py-14">
      <h2 className="font-display text-4xl font-semibold text-wine">Catálogo</h2>
      <div className="mt-2 h-px w-16 bg-gold" />

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Colecciones">
        {TAGS.map((t) => (
          <button key={t.id} type="button" onClick={() => setTag(t.id)} className={chip(tag === t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Categorías">
        <button type="button" onClick={() => setCategory("")} className={chip(category === "")}>
          Todas
        </button>
        {categories.map((c) => (
          <button key={c.id} type="button" onClick={() => setCategory(c.id)} className={chip(category === c.id)}>
            {c.name}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar producto"
          aria-label="Buscar producto"
          className="rounded-xl border border-rose bg-white px-4 py-3 text-base"
        />
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          aria-label="Talla"
          className="rounded-xl border border-rose bg-white px-4 py-3 text-base"
        >
          <option value="">Todas las tallas</option>
          {allSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          type="number"
          inputMode="numeric"
          min="0"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="Precio máximo (COP)"
          aria-label="Precio máximo en pesos"
          className="rounded-xl border border-rose bg-white px-4 py-3 text-base"
        />
        <label className="flex items-center gap-2 px-2 py-3 text-base">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="h-5 w-5 accent-[#8e2a52]"
          />
          Solo disponibles
        </label>
      </div>

      {loading && <p className="mt-10 text-center">Cargando catálogo…</p>}

      {error && (
        <div className="mt-10 text-center" role="alert">
          <p>{error}</p>
          <button type="button" onClick={load} className="mt-4 rounded-full bg-wine px-6 py-2 text-cream">
            Reintentar
          </button>
        </div>
      )}

      {!loading && !error && visible.length === 0 && (
        <p className="mt-10 text-center">
          {products.length === 0
            ? "Aún no hay productos publicados."
            : "No encontramos productos con esos filtros."}
        </p>
      )}

      <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visible.map((p) => {
          const img = mainImage(p);
          return (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-rose bg-white">
              <div className="relative aspect-[3/4] bg-blush">
                {img ? (
                  <img src={img} alt={p.name} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center px-2 text-center text-sm text-wine/70">
                    Sin fotografía
                  </div>
                )}
                {p.is_demo && (
                  <span className="absolute left-2 top-2 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                    Demo
                  </span>
                )}
                {p.sold_out && (
                  <span className="absolute right-2 top-2 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                    Agotado
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-3">
                <h3 className="font-display text-xl font-semibold leading-tight text-wine">{p.name}</h3>
                <p className="mt-1 font-medium">{money.format(p.price)}</p>
                {p.sizes.length > 0 && <p className="mt-1 text-xs">Tallas: {p.sizes.join(", ")}</p>}
                <a
                  href={whatsappLink(
                    `Hola, Boutique Tatiana. Estoy interesado/a en el producto ${p.name}. Quisiera conocer su disponibilidad.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 rounded-full border border-wine px-3 py-2 text-center text-sm font-medium text-wine"
                >
                  Consultar por WhatsApp
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
