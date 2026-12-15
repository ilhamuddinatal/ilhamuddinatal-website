import { ImageResponse } from "next/og";

// App icons are generated from code so they ship with the text-only
// GitHub snapshot (binary PNGs cannot be pushed through that path).
export const runtime = "edge";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ size: string }> },
) {
  const { size: sizeParam } = await params;
  const size = Math.min(1024, Math.max(48, Number(sizeParam) || 512));
  const codeSize = Math.round(size * 0.34);
  const wordSize = Math.round(size * 0.16);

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
          background: "linear-gradient(145deg, #07111F 0%, #0B1728 55%, #06344a 100%)",
          borderRadius: Math.round(size * 0.18),
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: Math.round(size * 0.62),
            height: Math.round(size * 0.62),
            borderRadius: "50%",
            border: `${Math.max(2, Math.round(size * 0.015))}px solid rgba(0,217,255,0.55)`,
            color: "#00D9FF",
            fontSize: codeSize,
            fontWeight: 800,
          }}
        >
          {"</>"}
        </div>
        <div
          style={{
            marginTop: Math.round(size * 0.04),
            color: "#FFFFFF",
            fontSize: wordSize,
            fontWeight: 800,
            letterSpacing: Math.round(size * 0.03),
          }}
        >
          ATAL
        </div>
      </div>
    ),
    { width: size, height: size },
  );
}
