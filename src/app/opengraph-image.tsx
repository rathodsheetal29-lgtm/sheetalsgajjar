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
          background: "linear-gradient(135deg, #102C26 0%, #163B32 55%, #1D5143 100%)",
          color: "#F7F5EF",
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
              borderRadius: "12px",
              background: "#B9A477",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
              color: "#102C26",
            }}
          >
            SG
          </div>
          <div style={{ fontSize: "20px", color: "#E9DFC9", letterSpacing: "0.14em" }}>
            SHEETALSGAJJAR.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "70px",
              fontWeight: 800,
              lineHeight: 1.04,
              color: "#F7F5EF",
            }}
          >
            Sheetal Gajjar
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#B9A477",
            }}
          >
            Mobile Project Manager &amp; Technical Project Manager
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#D4DDD5",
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
            color: "#E9DFC9",
          }}
        >
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              background: "rgba(185,164,119,0.16)",
              border: "1px solid rgba(185,164,119,0.5)",
            }}
          >
            13+ Years IT Experience
          </span>
          <span
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              background: "rgba(233,223,201,0.1)",
              border: "1px solid rgba(233,223,201,0.35)",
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
