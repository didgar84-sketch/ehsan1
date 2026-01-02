import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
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
          justifyContent: "space-between",
          padding: 64,
          background:
            "radial-gradient(900px circle at 30% 20%, rgba(56,189,248,0.35), transparent 55%), radial-gradient(900px circle at 80% 80%, rgba(244,114,182,0.22), transparent 60%), #050608",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: -1 }}>
            {site.name}
          </div>
          <div style={{ fontSize: 30, opacity: 0.85 }}>
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ fontSize: 22, opacity: 0.7 }}>{site.brand}</div>
          <div
            style={{
              fontSize: 18,
              opacity: 0.75,
              padding: "10px 14px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.10)",
            }}
          >
            تدریس خصوصی و آنلاین
          </div>
        </div>
      </div>
    ),
    size
  );
}
