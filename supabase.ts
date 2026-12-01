import { createClient } from "@supabase/supabase-js";

// Estas dos claves son PÚBLICAS por diseño (publishable/anon).
// La seguridad real la dan las políticas RLS de la base de datos.
const SUPABASE_URL = "https://ggbovlsxarliyihreiob.supabase.co";
const SUPABASE_KEY = "sb_publishable_9u4c_8ryTP4KOHoP0iwrLA_kgE9aREl";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export type Category = { id: string; name: string };

export type ProductImage = { url: string; position: number; is_primary: boolean };

export type Product = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  category_id: string | null;
  reference: string | null;
  sold_out: boolean;
  sizes: string[];
  colors: string[];
  is_new: boolean;
  is_featured: boolean;
  is_promo: boolean;
  is_demo: boolean;
  product_images: ProductImage[];
};
