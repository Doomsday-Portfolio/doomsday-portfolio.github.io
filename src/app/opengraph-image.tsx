import { ImageResponse } from "next/og";

export const dynamic = "force-static";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} - ${siteConfig.role}`;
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
          background: "#121211",
          color: "#e7e5e1",
          fontFamily: "monospace",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 36, marginTop: 20, color: "#a3a09a" }}>
          {`${siteConfig.role.toLowerCase()} · ${siteConfig.location.toLowerCase()}`}
        </div>
      </div>
    ),
    size,
  );
}
