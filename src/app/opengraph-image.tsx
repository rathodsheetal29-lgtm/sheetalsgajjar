import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Sheetal Gajjar — Mobile Project Manager & Technical Project Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          background: "linear-gradient(135deg, #040816 0%, #0c1a42 52%, #1d103e 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #2563eb, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#ffffff",
            }}
          >
            SG
          </div>
          <div style={{ fontSize: "22px", color: "#93c5fd", letterSpacing: "0.08em" }}>
            SHEETALSGAJJAR.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.05,
              color: "#ffffff",
            }}
          >
            Sheetal Gajjar
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#67e8f9",
            }}
          >
            Mobile Project Manager &amp; Technical Project Manager
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              maxWidth: "960px",
              lineHeight: 1.4,
            }}
          >
            Android, iOS, Flutter &amp; Cross-Platform Delivery Leadership · Ahmedabad, India
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "20px",
            color: "#e2e8f0",
          }}
        >
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(59,130,246,0.22)",
              border: "1px solid rgba(96,165,250,0.45)",
            }}
          >
            13+ Years IT Experience
          </span>
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(168,85,247,0.22)",
              border: "1px solid rgba(192,132,252,0.45)",
            }}
          >
            100+ Mobile Apps Delivered
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
