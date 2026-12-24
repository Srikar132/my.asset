import { ImageResponse } from "next/og";

export const alt = "Srikar Chinthala, full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card, generated at build time. Colors mirror the tokens in globals.css. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0e0e10",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 36 }}>
          srikar<span style={{ color: "#7cb7ff" }}>.dev</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, letterSpacing: -4 }}>
            <span style={{ color: "#7cb7ff", marginRight: 24 }}>{"{"}</span>
            Srikar Chinthala
            <span style={{ color: "#7cb7ff", marginLeft: 24 }}>{"}"}</span>
          </div>
          <div style={{ display: "flex", marginTop: 16, fontSize: 44, color: "#a3a3a8" }}>
            Full-stack developer. Web, mobile and backend.
          </div>
        </div>
        <div style={{ display: "flex", height: 10, width: 200, borderRadius: 5, background: "#7cb7ff" }} />
      </div>
    ),
    size,
  );
}
