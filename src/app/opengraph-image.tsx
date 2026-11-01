import { ImageResponse } from "next/og";

export const alt = "RPCDEN — A Community for Poker Enthusiasts";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(ellipse at 50% 0%, #063D2E 0%, #080B0A 70%)",
          color: "#F5F5F5",
        }}
      >
        <svg
          width="104"
          height="104"
          viewBox="0 0 24 24"
          fill="#D4AF37"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 18v4" />
          <path d="M2 14.499a5.5 5.5 0 0 0 9.591 3.675.6.6 0 0 1 .818.001A5.5 5.5 0 0 0 22 14.5c0-2.29-1.5-4-3-5.5l-5.492-5.312a2 2 0 0 0-3-.02L5 8.999c-1.5 1.5-3 3.2-3 5.5" />
        </svg>
        <div
          style={{
            marginTop: 28,
            fontSize: 120,
            fontWeight: 700,
            letterSpacing: 22,
            color: "#D4AF37",
          }}
        >
          RPCDEN
        </div>
        <div style={{ marginTop: 18, fontSize: 38, color: "#F5F5F5" }}>
          A Community for Poker Enthusiasts
        </div>
        <div style={{ marginTop: 36, fontSize: 24, color: "#9CA3AF" }}>
          Free recreational · Adults 18+ only
        </div>
      </div>
    ),
    size,
  );
}
