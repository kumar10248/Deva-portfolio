import { ImageResponse } from "next/server";
import { profile } from "@/constants/profile";

export const runtime = "edge";
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#111416",
          color: "#ecefee",
        }}
      >
        <div style={{ display: "flex", fontSize: 112, letterSpacing: -5, lineHeight: 1 }}>
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            borderTop: "2px solid #68cda5",
            paddingTop: 32,
            fontSize: 36,
          }}
        >
          <div style={{ display: "flex", color: "#68cda5" }}>{profile.role}</div>
          <div style={{ display: "flex", marginTop: 12, color: "#9ea7ab" }}>
            {profile.location}
          </div>
        </div>
      </div>
    ),
    size
  );
}
