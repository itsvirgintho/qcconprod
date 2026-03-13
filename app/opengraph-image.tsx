import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px 90px",
          background:
            "linear-gradient(135deg, #f7fffb 0%, #eaf6f1 100%)",
          color: "#0a1210",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ fontSize: "26px", letterSpacing: "8px", textTransform: "uppercase" }}>
          QC Construction Products
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "86px",
              fontWeight: 700,
              letterSpacing: "6px",
              textTransform: "uppercase",
              lineHeight: 1,
            }}
          >
            <span>Architectural</span>
            <span>Concrete Systems</span>
          </div>
          <div style={{ fontSize: "28px", marginTop: "18px", color: "#1b8a6e" }}>
            Integral Color · Stains · Overlayments · Sealers
          </div>
        </div>
        <div style={{ display: "flex", gap: "12px" }}>
          {["#77e3be", "#b0ebd6", "#7c7c7d", "#abaaac"].map((color) => (
            <span
              key={color}
              style={{
                width: "56px",
                height: "12px",
                background: color,
                borderRadius: "999px",
              }}
            />
          ))}
        </div>
      </div>
    ),
    size
  );
}
