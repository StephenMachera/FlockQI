"use client";

import { useEffect, useMemo, useState } from "react";
import { apiGet, type Agrovet, type Vet } from "@/lib/api";

type Tab = "vets" | "agrovets";

function waLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

export default function Marketplace() {
  const [tab, setTab] = useState<Tab>("vets");
  const [vets, setVets] = useState<Vet[]>([]);
  const [agrovets, setAgrovets] = useState<Agrovet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [county, setCounty] = useState("");
  const [availableOnly, setAvailableOnly] = useState(false);

  const fetchData = () =>
    Promise.all([apiGet<Vet[]>("/api/vets"), apiGet<Agrovet[]>("/api/agrovets")])
      .then(([v, a]) => {
        setVets(v);
        setAgrovets(a);
      })
      .catch(() => setError("We couldn't load the marketplace. Check that the FlockIQ API is running, then try again."))
      .finally(() => setLoading(false));

  useEffect(() => {
    fetchData();
  }, []);

  const retry = () => {
    setLoading(true);
    setError(null);
    fetchData();
  };

  const counties = useMemo(
    () => Array.from(new Set([...vets.map((v) => v.county), ...agrovets.map((a) => a.county)])).sort(),
    [vets, agrovets],
  );

  const q = query.trim().toLowerCase();
  const filteredVets = vets.filter(
    (v) =>
      (!q || [v.name, v.specialty, v.location].some((f) => f.toLowerCase().includes(q))) &&
      (!county || v.county === county) &&
      (!availableOnly || v.available),
  );
  const filteredAgrovets = agrovets.filter(
    (a) =>
      (!q || a.name.toLowerCase().includes(q) || a.location.toLowerCase().includes(q) || a.products.some((p) => p.name.toLowerCase().includes(q))) &&
      (!county || a.county === county),
  );

  const resultCount = tab === "vets" ? filteredVets.length : filteredAgrovets.length;
  const hasFilters = q || county || availableOnly;

  return (
    <section className="container-page py-12">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div role="tablist" aria-label="Provider type" className="inline-flex w-fit rounded-full bg-white p-1 shadow-sm">
          {(["vets", "agrovets"] as Tab[]).map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                tab === t ? "bg-deep-forest text-white" : "text-forest hover:bg-mint-soft"
              }`}
            >
              {t === "vets" ? `Vets (${vets.length})` : `Agrovets (${agrovets.length})`}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor="mk-search">Search</label>
          <input
            id="mk-search"
            className="input sm:w-64"
            placeholder={tab === "vets" ? "Search name, specialty, town" : "Search shop, town or product"}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <label className="sr-only" htmlFor="mk-county">County</label>
          <select id="mk-county" className="input sm:w-44" value={county} onChange={(e) => setCounty(e.target.value)}>
            <option value="">All counties</option>
            {counties.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          {tab === "vets" && (
            <label className="flex items-center gap-2 text-sm text-forest">
              <input type="checkbox" className="h-4 w-4 accent-brand" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} />
              Available now
            </label>
          )}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted" aria-live="polite">
        {!loading && !error && `${resultCount} ${tab === "vets" ? "vet" : "agrovet"}${resultCount === 1 ? "" : "s"} found`}
      </p>

      {loading && (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-busy="true">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="card h-48 animate-pulse bg-white/60" />
          ))}
        </div>
      )}

      {error && (
        <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800" role="alert">
          <p>{error}</p>
          <button onClick={retry} className="btn-primary mt-4">Try again</button>
        </div>
      )}

      {!loading && !error && resultCount === 0 && (
        <div className="card mt-6 text-center">
          {hasFilters ? (
            <>
              <p className="font-semibold text-deep-forest">No {tab} match your search.</p>
              <button
                className="btn-secondary mt-4"
                onClick={() => {
                  setQuery("");
                  setCounty("");
                  setAvailableOnly(false);
                }}
              >
                Clear filters
              </button>
            </>
          ) : (
            <>
              <p className="font-semibold text-deep-forest">
                No {tab === "vets" ? "vets" : "agrovets"} listed yet
              </p>
              <p className="mt-2 text-sm text-muted">
                Real providers will appear here after they apply and are approved. Are you a vet or agrovet?
              </p>
              <a href="#join" className="btn-primary mt-4 inline-flex">
                Apply to join
              </a>
            </>
          )}
        </div>
      )}

      {!loading && !error && tab === "vets" && (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredVets.map((v) => (
            <article key={v.id} className="card flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-deep-forest font-semibold text-mint">
                    {v.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
                  </span>
                  <div>
                    <h3 className="font-semibold text-deep-forest">{v.name}</h3>
                    <p className="text-sm text-muted">{v.location}, {v.county}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                    v.available ? "bg-mint-soft text-forest" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {v.available ? "Available" : "Busy"}
                </span>
              </div>
              <p className="mt-4 text-sm text-deep-forest">{v.specialty}</p>
              <dl className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div><dt className="text-muted">Rating</dt><dd className="font-semibold text-deep-forest">★ {v.rating.toFixed(1)}</dd></div>
                <div><dt className="text-muted">Consult</dt><dd className="font-semibold text-deep-forest">KES {v.consult_fee_kes.toLocaleString()}</dd></div>
                <div><dt className="text-muted">Farm visits</dt><dd className="font-semibold text-deep-forest">{v.farm_visits ? "Yes" : "No"}</dd></div>
              </dl>
              <div className="mt-auto flex gap-2 pt-6">
                <a href={`tel:${v.phone.replace(/\s/g, "")}`} className="btn-secondary flex-1 px-3">Call</a>
                <a
                  href={waLink(v.whatsapp, `Hello ${v.name}, I found you on FlockIQ and need advice about my flock.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 px-3"
                >
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {!loading && !error && tab === "agrovets" && (
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {filteredAgrovets.map((a) => (
            <article key={a.id} className="card flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-deep-forest">{a.name}</h3>
                  <p className="text-sm text-muted">{a.location}, {a.county}</p>
                </div>
                {a.delivers && <span className="rounded-full bg-mint-soft px-2.5 py-1 text-xs font-semibold text-forest">Delivers</span>}
              </div>
              <table className="mt-4 w-full text-left text-sm">
                <caption className="sr-only">Products at {a.name}</caption>
                <thead>
                  <tr className="border-b border-deep-forest/10 text-xs text-muted">
                    <th className="py-2 font-medium">Product</th>
                    <th className="py-2 font-medium">Unit</th>
                    <th className="py-2 text-right font-medium">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {a.products.map((p) => (
                    <tr key={p.id} className="border-b border-deep-forest/5 last:border-0">
                      <td className="py-2">
                        <span className="text-deep-forest">{p.name}</span>
                        <span className="ml-2 text-xs text-muted">{p.category}</span>
                        {!p.in_stock && <span className="ml-2 text-xs font-semibold text-amber-700">Out of stock</span>}
                      </td>
                      <td className="py-2 text-muted">{p.unit}</td>
                      <td className="py-2 text-right font-semibold text-deep-forest tabular-nums">KES {p.price_kes.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="mt-auto flex gap-2 pt-6">
                <a href={`tel:${a.phone.replace(/\s/g, "")}`} className="btn-secondary flex-1 px-3">Call</a>
                <a
                  href={waLink(a.whatsapp, `Hello ${a.name}, I found you on FlockIQ. Do you have the following in stock?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 px-3"
                >
                  WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      <p className="mt-8 text-xs text-muted">
        Listings are for registered providers only. Online ordering of animal drugs will open once regulatory
        requirements are confirmed.
      </p>
    </section>
  );
}
