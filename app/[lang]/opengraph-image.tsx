import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { defaultLocale, isLocale, locales, t } from "@/lib/i18n";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nicholas Isaiah — Web, Systems & ML Portfolio";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : defaultLocale;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#F7F6F2",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 30, fontWeight: 700 }}>
            <span>{profile.initials}</span>
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: "#2B4EFF",
                marginTop: 10,
              }}
            />
          </div>
          <div
            style={{
              fontSize: 18,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#6B6B66",
            }}
          >
            {t(profile.status, lang)}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 940 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: "#6B6B66" }}>
            {t(profile.sub, lang)}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E4E2DA",
            paddingTop: 28,
            fontSize: 20,
            color: "#6B6B66",
          }}
        >
          <span>{profile.pillars.map((p) => t(p, lang)).join(" · ")}</span>
          <span style={{ color: "#2B4EFF", fontWeight: 600 }}>{t(profile.location, lang)}</span>
        </div>
      </div>
    ),
    size
  );
}
