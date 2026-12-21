import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pages, pageKeys, type PageKey } from "@/lib/pages";

// Branded 1200x630 link-preview image for each page, e.g. /og?page=services&lang=es
export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const key = (pageKeys.includes(searchParams.get("page") as PageKey) ? searchParams.get("page") : "home") as PageKey;
  const lang = searchParams.get("lang") === "es" ? "es" : "en";
  const p = pages[key][lang];
  const photo = await readFile(path.join(process.cwd(), "public/images/sandra-portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const tagline = lang === "es" ? "Consultora de eCommerce y Marketing Digital · Dubái" : "Ecommerce & Digital Marketing Consultant · Dubai";
  const title = key === "home" ? (lang === "es" ? "¿Te cuesta vender tus productos online?" : "Are you struggling to sell your products online?") : p.title;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#003862", color: "white", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px", width: 780 }}>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#9fe0ec" }}>{tagline}</div>
          <div style={{ display: "flex", fontSize: title.length > 60 ? 52 : 62, fontWeight: 700, lineHeight: 1.12 }}>{title}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30 }}>
            <div style={{ display: "flex", width: 14, height: 14, borderRadius: 7, background: "#4fabbd" }} />
            <div style={{ display: "flex" }}>Sandra Chaparro · sandrachaparro.com</div>
          </div>
        </div>
        <img src={src} width={420} height={630} style={{ objectFit: "cover" }} alt="" />
      </div>
    ),
    { width: 1200, height: 630, headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } },
  );
}
