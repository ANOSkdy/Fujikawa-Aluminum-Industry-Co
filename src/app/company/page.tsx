import Link from "next/link";
import { getCompanyProfile } from "@/lib/airtable";

export default async function CompanyPage() {
  const record = await getCompanyProfile();
  const fields = record?.fields ?? {};

  const name = fields.name ?? "株式会社藤川アルミ工業";
  const postal = fields.postal_code ?? "〒003-0835";
  const addressPref = fields.address_pref ?? "北海道";
  const addressCity = fields.address_city ?? "札幌市白石区";
  const addressLine = fields.address_line ?? "北郷5条7丁目2-38";
  const tel = fields.tel ?? "011-873-1044";
  const fax = fields.fax ?? "011-873-0939";
  const email = fields.email ?? "";
  const serviceArea =
    fields.service_area ??
    "北海道札幌市を中心に、アルミサッシ加工・取付および建具工事に対応します。";
  const licenseInfo =
    fields.license_info ??
    "北海道知事許可 第707022号（建具工事業）";
  const establishedOn = fields.established_on ?? "1973年";

  const fullAddress = `${addressPref}${addressCity}${addressLine}`;

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-10 space-y-12">
        {/* ページタイトル */}
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Company
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            事業内容・会社情報
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 md:text-base">
            アルミサッシ加工・取付、ビル用・住宅用サッシ施工、建具工事を中心に、
            北海道札幌市を拠点として地域の建設現場を支えています。
          </p>
        </header>

        {/* 上部カラーバンド（画像プレースホルダー） */}
        <section className="rounded-[32px] border border-[#d5e3ff] bg-white shadow-sm">
          <div className="relative h-64 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0d1b3e] to-[#0047AB] md:h-80">
            <div className="flex h-full items-center justify-center">
              <span className="pointer-events-none select-none text-4xl font-bold tracking-[0.2em] text-white/10 md:text-6xl">
                ALUMINUM&nbsp;SASH
              </span>
            </div>
          </div>
        </section>

        {/* 事業内容セクション */}
        <section className="space-y-6">
          <header className="space-y-2">
            <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
              事業内容
            </h2>
            <p className="text-sm text-slate-600">
              建物の開口部に関するご要望に、加工から取付まで一貫してお応えします。
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            {/* アルミサッシ加工・取付 */}
            <article className="flex flex-col rounded-xl border border-[#9eb9df] bg-[#f5f8ff] p-5 shadow-sm">
              <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                SERVICE 01
              </span>
              <h3 className="mt-3 text-base font-semibold text-primary">
                アルミサッシ加工・取付
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                アルミサッシの精密な加工と確実な取付施工を行います。
                建物の気密性・断熱性・耐久性の向上に貢献します。
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-700">
                <li>アルミサッシの現場採寸・加工</li>
                <li>新築・改修工事への対応</li>
                <li>精度の高い取付施工</li>
              </ul>
            </article>

            {/* ビル用サッシ・住宅用サッシ */}
            <article className="flex flex-col rounded-xl border border-[#9eb9df] bg-[#f5f8ff] p-5 shadow-sm">
              <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                SERVICE 02
              </span>
              <h3 className="mt-3 text-base font-semibold text-primary">
                ビル用サッシ・住宅用サッシ
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                ビルから一般住宅まで、用途・規模・仕様に応じた
                サッシ製品の施工・取付に対応します。
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-700">
                <li>ビル用アルミサッシの施工</li>
                <li>住宅用サッシの取付・交換</li>
                <li>各メーカー製品への対応</li>
              </ul>
            </article>

            {/* 建具工事 */}
            <article className="flex flex-col rounded-xl border border-[#9eb9df] bg-[#f5f8ff] p-5 shadow-sm">
              <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                SERVICE 03
              </span>
              <h3 className="mt-3 text-base font-semibold text-primary">
                建具工事
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                新築・リフォームを問わず、建具全般の施工・取付工事を
                丁寧にご対応します。
              </p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-700">
                <li>各種建具の取付・調整</li>
                <li>新築・改修・リフォームへの対応</li>
                <li>現場状況に合わせた施工提案</li>
              </ul>
            </article>
          </div>
        </section>

        {/* 会社情報セクション */}
        <section className="space-y-6">
          <header className="space-y-2">
            <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
              会社情報
            </h2>
            <p className="text-sm text-slate-600">
              1973年創業。北海道札幌市白石区を拠点に、地域の建設現場を支え続けています。
            </p>
          </header>

          <div className="grid gap-8 md:grid-cols-[3fr,2fr] md:items-start">
            {/* 左：会社基本情報 */}
            <div className="space-y-4 rounded-xl border border-[#9eb9df] bg-white p-7 shadow-md">
              <dl className="space-y-4 text-[15px] text-slate-800 md:text-base">
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wide text-primary">
                    COMPANY
                  </dt>
                  <dd className="text-lg font-bold text-primary">
                    {name}
                  </dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    所在地
                  </dt>
                  <dd>
                    <div>{postal}</div>
                    <div>{fullAddress}</div>
                  </dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    電話
                  </dt>
                  <dd className="font-medium">{tel}</dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    FAX
                  </dt>
                  <dd className="font-medium">{fax}</dd>
                </div>
                {email && (
                  <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                    <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                      メール
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${email}`}
                        className="font-medium text-primary underline-offset-2 hover:underline"
                      >
                        {email}
                      </a>
                    </dd>
                  </div>
                )}
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    設立
                  </dt>
                  <dd className="font-medium">{establishedOn}</dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    資本金
                  </dt>
                  <dd className="font-medium">1,000万円</dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    従業員数
                  </dt>
                  <dd className="font-medium">21人</dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    対応エリア
                  </dt>
                  <dd>{serviceArea}</dd>
                </div>
                <div className="flex flex-col gap-1 md:flex-row md:gap-4">
                  <dt className="w-28 shrink-0 text-sm font-semibold text-primary">
                    許可・資格
                  </dt>
                  <dd className="whitespace-pre-line">{licenseInfo}</dd>
                </div>
              </dl>
            </div>

            {/* 右：Googleマップ + お問い合わせカード */}
            <div className="space-y-4">
              {/* Google マップ */}
              <div className="rounded-xl bg-white p-4 shadow-sm">
                <div className="mb-2 font-semibold text-slate-700">
                  アクセス（Googleマップ）
                </div>
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-300">
                  <iframe
                    src="https://maps.google.com/maps?q=北海道札幌市白石区北郷5条7丁目2-38&output=embed&hl=ja&z=16"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  〒003-0835 北海道札幌市白石区北郷5条7丁目2-38
                </p>
              </div>

              {/* お問い合わせ案内 */}
              <div className="rounded-xl border border-primary bg-primary-light/40 p-4 text-xs text-slate-800">
                <div className="font-semibold text-primary">
                  お問い合わせ・ご相談
                </div>
                <p className="mt-2">
                  工事のご相談やお見積り、サッシ・建具工事に関するお問い合わせは
                  下記お問い合わせフォームよりお気軽にご連絡ください。
                </p>
                <Link
                  href="/contact"
                  className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline"
                >
                  お問い合わせページへ
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
