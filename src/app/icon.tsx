import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#0047AB",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "6px",
        }}
      >
        {/* Sash cross motif */}
        <div
          style={{
            position: "absolute",
            width: "2px",
            height: "22px",
            background: "rgba(255,255,255,0.85)",
            top: "5px",
            left: "15px",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "22px",
            height: "2px",
            background: "rgba(255,255,255,0.85)",
            top: "15px",
            left: "5px",
          }}
        />
        <div
          style={{
            color: "white",
            fontSize: "10px",
            fontWeight: "bold",
            letterSpacing: "-0.5px",
            fontFamily: "sans-serif",
            position: "absolute",
            bottom: "3px",
            right: "4px",
          }}
        >
          FA
        </div>
      </div>
    ),
    { ...size }
  );
}
