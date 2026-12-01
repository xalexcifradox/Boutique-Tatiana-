// Datos de la marca. En la ETAPA 7 se leerán desde Supabase (site_settings)
// para que la propietaria los edite desde el panel.
export const BRAND = {
  name: "Boutique Tatiana",
  tagline: "Ropa • Maquillaje • Skincare • y más",
  whatsappDisplay: "322 561 21 62",
  whatsapp: "573225612162", // +57 (Colombia) + 3225612162
};

export const CATEGORIES = [
  { id: "mujer", name: "Mujer" },
  { id: "hombre", name: "Hombre" },
  { id: "calzado", name: "Calzado" },
  { id: "maquillaje", name: "Maquillaje" },
  { id: "skincare", name: "Skincare" },
  { id: "accesorios", name: "Accesorios" },
];

export function whatsappLink(message: string): string {
  return `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(message)}`;
}
