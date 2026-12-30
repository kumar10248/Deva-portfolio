import { ImageResponse } from "next/server";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b684c",
          color: "#ffffff",
          fontSize: 84,
          fontWeight: 700,
          borderRadius: 0,
        }}
      >
        KD
      </div>
    ),
    size
  );
}
