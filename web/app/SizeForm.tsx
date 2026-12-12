"use client";

import { useState, type FormEvent } from "react";
import type { StockItem } from "@/lib/stock";

export default function SizeForm({ sizes }: { sizes: StockItem[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const chosen = sizes.find((s) => s.sku === selected);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/bag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sku: selected }),
      });
      const data = await res.json();
      setStatus(res.ok ? { kind: "ok", text: data.message } : { kind: "error", text: data.error });
    } catch {
      setStatus({ kind: "error", text: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <div className="size-head">
        <h2>Select Size (US)</h2>
        <a href="#" className="size-guide">Size Guide</a>
      </div>

      <fieldset className="size-grid">
        <legend className="sr-only">Select a size</legend>
        {sizes.map((s) => {
          const soldOut = !s.in_stock;
          return (
            <label
              key={s.sku}
              className={`size ${soldOut ? "sold-out" : ""} ${selected === s.sku ? "selected" : ""}`}
            >
              <input
                type="radio"
                name="sku"
                value={s.sku}
                disabled={soldOut}
                checked={selected === s.sku}
                onChange={() => {
                  setSelected(s.sku);
                  setStatus(null);
                }}
                aria-label={soldOut ? `${s.size_label}, sold out, unavailable` : s.size_label}
              />
              {s.size_label}
            </label>
          );
        })}
      </fieldset>

      <p className="low-stock" aria-live="polite">
        {chosen?.stock_status === "low_stock" ? "Just a few left in this size." : ""}
      </p>

      {chosen && (
        <div className="bag-bar">
          <span className="bag-size">{chosen.size_label}</span>
          <button type="submit" disabled={submitting}>
            {submitting ? "Adding…" : "Add to Bag"}
          </button>
          {status && (
            <p className={`bag-status ${status.kind}`} role="status">
              {status.text}
            </p>
          )}
        </div>
      )}
    </form>
  );
}
