// Local: set NEXT_PUBLIC_API_URL=http://localhost:8000 in .env.local
// Vercel: leave unset so the browser calls same-origin /api/* (rewritten to the backend service)
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type Vet = {
  id: number;
  name: string;
  specialty: string;
  location: string;
  county: string;
  phone: string;
  whatsapp: string;
  rating: number;
  available: boolean;
  farm_visits: boolean;
  consult_fee_kes: number;
};

export type Product = {
  id: number;
  agrovet_id: number;
  name: string;
  category: string;
  unit: string;
  price_kes: number;
  in_stock: boolean;
};

export type Agrovet = {
  id: number;
  name: string;
  location: string;
  county: string;
  phone: string;
  whatsapp: string;
  delivers: boolean;
  products: Product[];
};

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return res.json();
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    const detail = Array.isArray(data?.detail)
      ? data.detail.map((d: { loc?: string[]; msg: string }) => `${d.loc?.at(-1) ?? "field"}: ${d.msg}`).join(", ")
      : data?.detail;
    throw new Error(detail || `Request failed (${res.status})`);
  }
  return res.json();
}
