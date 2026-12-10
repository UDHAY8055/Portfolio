import { ImageResponse } from "next/og";
import { ME } from "@/lib/data";

export const alt = `${ME.name} · ${ME.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Preview card shown when the portfolio link is shared (LinkedIn, WhatsApp, email)
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#FAF9F6",
          color: "#141414",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "#2F5D50",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            U
          </div>
          <div style={{ fontSize: 30, color: "#5F5F5F", fontFamily: "sans-serif" }}>Portfolio</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1 }}>{ME.name}</div>
          <div style={{ marginTop: 24, fontSize: 40, color: "#2F5D50" }}>{ME.role}</div>
        </div>
        <div style={{ fontSize: 28, color: "#5F5F5F", fontFamily: "sans-serif" }}>
          Projects · Experience · Skills · {ME.location}
        </div>
      </div>
    ),
    size
  );
}
