import { ImageResponse } from "next/og";
import portfolioData from "@/lib/data.json";

export const alt = "Keerthan Poojary — Backend & Distributed Systems Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { profile } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#fbf9f5",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: "#b41d11" }} />
          <div style={{ fontSize: 24, color: "#b41d11", letterSpacing: 6, fontWeight: 700 }}>
            {profile.brandName.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 72, fontWeight: 700, color: "#000000", lineHeight: 1.1 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 38, color: "#b41d11", fontStyle: "italic", marginTop: 8 }}>
            {profile.title}
          </div>
          <div style={{ fontSize: 26, color: "#444748", marginTop: 24, maxWidth: 900 }}>
            {profile.specialty}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 20, color: "#747878", letterSpacing: 4 }}>
          {profile.location.toUpperCase()} — AVAILABLE FOR PROJECTS
        </div>
      </div>
    ),
    { ...size }
  );
}
