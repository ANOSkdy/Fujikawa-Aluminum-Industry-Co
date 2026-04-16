const siteName = "株式会社藤川アルミ工業";
const defaultTitle =
  "株式会社藤川アルミ工業 | 北海道札幌市のアルミサッシ加工・建具工事";
const defaultDescription =
  "株式会社藤川アルミ工業は、北海道札幌市白石区を拠点にアルミサッシ加工・取付、ビル用・住宅用サッシ施工、建具工事を行う専門会社です。1973年創業、地域に根ざした確かな施工をご提供します。";

// デプロイ先の本番 URL を .env で指定しておくと安全
// NEXT_PUBLIC_SITE_URL がなければ暫定ドメインを既定値に
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://fujikawa-alumi.jp";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: siteName,
  url: baseUrl,
  description: defaultDescription,
  address: {
    "@type": "PostalAddress",
    streetAddress: "北郷5条7丁目2-38",
    addressLocality: "札幌市白石区",
    addressRegion: "北海道",
    postalCode: "003-0835",
    addressCountry: "JP",
  },
  telephone: "+81-11-873-1044",
  areaServed: ["札幌市", "北海道"],
  sameAs: [baseUrl],
  makesOffer: [
    {
      "@type": "Offer",
      name: "アルミサッシ加工・取付",
    },
    {
      "@type": "Offer",
      name: "ビル用サッシ・住宅用サッシ",
    },
    {
      "@type": "Offer",
      name: "建具工事",
    },
  ],
};

export default function Head() {
  return (
    <>
      <title>{defaultTitle}</title>
      <meta name="description" content={defaultDescription} />
      <meta
        name="keywords"
        content="株式会社藤川アルミ工業, 北海道, 札幌市, 白石区, アルミサッシ, 建具工事, ビル用サッシ, 住宅用サッシ, サッシ加工, 取付工事"
      />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="format-detection" content="telephone=no" />

      {/* OGP / SNS シェア用 */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={defaultTitle} />
      <meta property="og:description" content={defaultDescription} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={baseUrl} />
      <meta property="og:image" content={`${baseUrl}/images/ogp.svg`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={defaultTitle} />
      <meta name="twitter:description" content={defaultDescription} />
      <meta name="twitter:image" content={`${baseUrl}/images/ogp.svg`} />

      {/* 構造化データ（JSON-LD） */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
