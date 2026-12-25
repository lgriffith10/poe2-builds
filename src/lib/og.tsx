import { ImageResponse } from "next/og";
import { LogoMark } from "@/components/logo-mark";
import type { Tier } from "./types";

/** Share images (Open Graph): 1200x630 cards in the site's colours. Text and shapes only (no WebP game art). */
export const OG_SIZE = { width: 1200, height: 630 };

const GOLD = "#ffe3a6";
/** Public address shown in the corner (SITE_URL, or URL on Netlify builds). */
const SITE = process.env.SITE_URL ?? process.env.URL;
const SITE_HOST = SITE ? new URL(SITE).host : null;
const TIER_COLOR: Record<Tier, string> = { S: "#f0705c", A: "#eea056", B: "#dfc257", C: "#8cc873", D: "#93a1ae" };

export interface OgCard {
  eyebrow: string;
  title: string;
  subtitle?: string;
  /** Round emblem (class colour and letters). */
  emblem?: { color: string; glyph: string };
  tiers?: { label: string; tier: Tier }[];
  chips?: string[];
  footer: string;
}

export function ogImage(card: OgCard) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background: "#1a1f24",
          color: "#e1e6e9",
          
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <LogoMark size={56} />
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700 }}>
            Exile Codex
          </div>
          <div style={{ display: "flex", marginLeft: "auto", fontSize: 24, color: "#a9b3ba" }}>
            {card.eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 36 }}>
          {card.emblem && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 150,
                height: 150,
                borderRadius: 999,
                border: `5px solid ${card.emblem.color}`,
                background: `${card.emblem.color}26`,
                color: card.emblem.color,
                fontSize: 64,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {card.emblem.glyph}
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
            <div style={{ display: "flex", fontSize: card.title.length > 32 ? 58 : 72, fontWeight: 700, lineHeight: 1.05 }}>{card.title}</div>
            {card.subtitle && <div style={{ display: "flex", fontSize: 30, color: "#a9b3ba", lineHeight: 1.3 }}>{card.subtitle}</div>}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
          <div style={{ display: "flex", gap: 22 }}>
            {(card.tiers ?? []).map((t) => (
              <div key={t.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 70,
                    height: 70,
                    borderRadius: 12,
                    background: TIER_COLOR[t.tier],
                    color: "#0c0a08",
                    fontSize: 42,
                    fontWeight: 700,
                  }}
                >
                  {t.tier}
                </div>
                <div style={{ display: "flex", fontSize: 18, color: "#a9b3ba" }}>{t.label}</div>
              </div>
            ))}
            {!card.tiers?.length &&
              (card.chips ?? []).map((c) => (
                <div key={c} style={{ display: "flex", padding: "8px 18px", borderRadius: 999, border: "2px solid #4d5a65", fontSize: 24, color: "#e1e6e9" }}>
                  {c}
                </div>
              ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10 }}>
            {card.tiers?.length
              ? (card.chips ?? []).slice(0, 3).map((c) => (
                  <div key={c} style={{ display: "flex", padding: "6px 16px", borderRadius: 999, border: "2px solid #4d5a65", fontSize: 22 }}>
                    {c}
                  </div>
                ))
              : null}
            <div style={{ display: "flex", fontSize: 22, color: GOLD }}>{SITE_HOST ?? card.footer}</div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
