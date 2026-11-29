import { ImageResponse } from "next/og";
import { display, siteConfig } from "@/config/site";

export const alt = `${display(siteConfig.name)} — ${siteConfig.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: 80,
          background: "radial-gradient(circle at 30% 0%, rgba(124,124,255,0.35), transparent 55%), #050507",
          color: "#ededf0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, color: "#7c7cff", marginBottom: 24 }}>{siteConfig.roles[0]}</div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{display(siteConfig.name)}</div>
        <div style={{ fontSize: 44, marginTop: 24, color: "#a1a1aa" }}>{siteConfig.headline}</div>
      </div>
    ),
    size,
  );
}
