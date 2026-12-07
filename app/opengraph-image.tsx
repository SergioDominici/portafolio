import { ImageResponse } from "next/og";

// Imagen que aparece al compartir el link (WhatsApp, LinkedIn, X…).
export const alt = "Sergio Dominici — Desarrollador Web en Cúcuta";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background:
            "radial-gradient(60% 70% at 20% 0%, rgba(180,120,255,0.22), transparent 70%), radial-gradient(50% 60% at 90% 10%, rgba(244,63,94,0.12), transparent 70%), #08080a",
          color: "#f4f4f6",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 28,
            color: "#b3b3bd",
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#b478ff" }} />
          Disponible para trabajar
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 92, fontWeight: 700, letterSpacing: -2 }}>
          Sergio&nbsp;<span style={{ color: "#b478ff" }}>Dominici</span>
        </div>
        <div style={{ display: "flex", marginTop: 18, fontSize: 40, color: "#b3b3bd", lineHeight: 1.35 }}>
          Desarrollador web en Cúcuta, Colombia.
        </div>
        <div style={{ display: "flex", marginTop: 6, fontSize: 40, color: "#b3b3bd", lineHeight: 1.35 }}>
          Tiendas online y páginas web que venden.
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 48 }}>
          {["Next.js", "React", "TypeScript", "Firebase"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 26,
                padding: "10px 22px",
                borderRadius: 14,
                border: "1px solid #34343d",
                background: "#101013",
                color: "#f4f4f6",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
