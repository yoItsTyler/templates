import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0e1218", color: "#e8ecf2", fontFamily: "sans-serif" }}>
        <div style={{ fontSize: 40, color: "#6ea8fe", marginBottom: 24 }}>Lune Vista</div>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1 }}>Custom software and SaaS development</div>
        <div style={{ fontSize: 32, color: "#a3aebd", marginTop: 32 }}>Louisville, Kentucky. Serving US companies.</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
