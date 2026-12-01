import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The "AA" box from the top bar. */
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
          background: "#0c0c0b",
          color: "#e8e4da",
          border: "5px solid #e8e4da",
          fontSize: 30,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "monospace",
        }}
      >
        AA
      </div>
    ),
    size,
  );
}
