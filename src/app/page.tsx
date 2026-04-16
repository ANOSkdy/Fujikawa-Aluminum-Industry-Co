import Link from "next/link";
import { getLatestNews, getVehicles, getAttachmentUrl } from "@/lib/airtable";

export default async function HomePage() {
  const [news, works] = await Promise.all([
    getLatestNews(3),
    getVehicles(6),
  ]);

  return (
    <div className="pb-16">
      {/* ===== フル幅ヒーロー（グラデーション背景） ===== */}
      <section
        className="relative h-[70vh] min-h-[420px] w-full overflow-hidden md:h-[85vh] md:min-h-[520px]"
        style={{
          background:
            "linear-gradient(135deg, #0a0e1a 0%, #0d1b3e 55%, #0a0e1a 100%)",
        }}
      >
        <div className="absolute inset-0 bg-black/20" />

        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="mx-auto max-w-4xl px-4 text-center text-white">
            <p className="text-xs font-semibold tracking-[0.25em] md:text-sm">
              HOKKAIDO SAPPORO
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-6xl">
              藤川アルミ工業
            </h1>
            <div className="mt-4 space-y-1 text-sm text-slate-200 md:text-base">
              <p>札幌市を拠点に、アルミサッシ加工・取付と建具工事に対応。</p>
              <p>ビル用サッシ・住宅用サッシを通じて、建物の快適性と機能性を支えます。</p>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/company"
                className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/20 hover:bg-primary-dark"
              >
                事業内容を見る
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/80 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur hover:bg-white/20"
              >
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== コンテンツ本体 ===== */}
      <div className="mx-auto mt-16 max-w-6xl space-y-16 px-4">
        {/* News お知らせ */}
        <section className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              News
            </p>
            <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
              お知らせ
            </h2>
          </header>

          <div className="overflow-hidden rounded-2xl border border-[#d5e3ff] bg-[#f5f8ff] shadow-sm">
            <div className="divide-y divide-slate-200">
              {news.map((n) => {
                const category = n.fields.category || "お知らせ";
                const date = n.fields.published_at;
                const title = n.fields.title;
                const slug = n.fields.slug;

                return (
                  <article
                    key={n.id}
                    className="px-4 py-4 transition-colors hover:bg-white/80 md:px-6 md:py-5"
                  >
                    <div className="flex flex-col gap-1 md:flex-row md:items-center md:gap-6">
                      <div className="flex items-center gap-3 text-xs text-slate-500">
                        {date && (
                          <span className="font-semibold">{date}</span>
                        )}
                        <span className="inline-flex items-center rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                          {category}
                        </span>
                      </div>
                      <div className="md:flex-1">
                        {slug ? (
                          <Link
                            href={`/news/${slug}`}
                            className="text-sm font-semibold text-slate-900 hover:underline"
                          >
                            {title}
                          </Link>
                        ) : (
                          <p className="text-sm font-semibold text-slate-900">
                            {title}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="text-right">
            <Link
              href="/news"
              className="text-sm font-semibold text-primary hover:underline"
            >
              お知らせ一覧を見る
            </Link>
          </div>
        </section>

        {/* 事業内容サマリ */}
        <section id="services" className="space-y-6">
          <header className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              Services
            </p>
            <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
              事業内容
            </h2>
            <p className="text-sm text-slate-600">
              アルミサッシ加工・取付から建具工事まで、建物の開口部に関するご要望にトータルで対応します。
            </p>
          </header>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold">アルミサッシ加工・取付</h3>
              <p className="mt-2 text-sm text-slate-600">
                アルミサッシの精密な加工と確実な取付施工で、建物の気密性・耐久性を高めます。
              </p>
              <Link
                href="/company"
                className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                詳しく見る
              </Link>
            </div>

            <div className="rounded-lg bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold">ビル用サッシ・住宅用サッシ</h3>
              <p className="mt-2 text-sm text-slate-600">
                ビルから住宅まで、用途・規模に応じた最適なサッシ製品の施工・取付に対応します。
              </p>
              <Link
                href="/company"
                className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                詳しく見る
              </Link>
            </div>

            <div className="rounded-lg bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold">建具工事</h3>
              <p className="mt-2 text-sm text-slate-600">
                新築・リフォームを問わず、建具全般の施工・取付工事を丁寧にご対応します。
              </p>
              <Link
                href="/company"
                className="mt-3 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                詳しく見る
              </Link>
            </div>
          </div>
        </section>

        {/* 施工実績ダイジェスト（Airtable連携） */}
        {works.length > 0 && (
          <section className="space-y-6">
            <header className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                Works
              </p>
              <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
                施工実績
              </h2>
              <p className="text-sm text-slate-600">
                これまでの施工事例の一部をご紹介します。
              </p>
            </header>
            <div className="grid gap-4 md:grid-cols-3">
              {works.map((v) => {
                const imageSrc = getAttachmentUrl(v.fields.image_url);

                return (
                  <article
                    key={v.id}
                    className="flex flex-col overflow-hidden rounded-lg bg-white shadow-sm"
                  >
                    <div className="relative h-32 bg-slate-200">
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={v.fields.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-slate-500">
                          施工イメージ
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="text-sm font-semibold">{v.fields.name}</h3>
                      {v.fields.vehicle_type && (
                        <p className="mt-1 text-xs text-slate-500">
                          {v.fields.vehicle_type}
                        </p>
                      )}
                      {v.fields.description && (
                        <p className="mt-2 line-clamp-3 text-xs text-slate-600">
                          {v.fields.description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <div>
              <Link
                href="/service"
                className="text-sm font-semibold text-primary hover:underline"
              >
                施工実績一覧を見る
              </Link>
            </div>
          </section>
        )}

        {/* 採用情報エリア */}
        <section
          className="relative overflow-hidden rounded-3xl px-6 py-10 text-slate-50 md:px-10 md:py-14"
          style={{
            background:
              "linear-gradient(135deg, #0a0e1a 0%, #0d1b3e 60%, #0a0e1a 100%)",
          }}
        >
          <div className="relative z-10 grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
            <div className="space-y-4">
              <p className="text-xs font-semibold tracking-[0.25em] text-white/80">
                RECRUIT
              </p>
              <h2 className="text-2xl font-bold leading-relaxed md:text-3xl">
                一緒に働く仲間を募集しています。
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 md:text-base">
                アルミサッシ・建具工事の専門職として、地域の建設現場を支えるスタッフを募集しています。
                募集状況や業務内容の詳細につきましては、お問い合わせください。
              </p>

              <div className="mt-4 flex flex-wrap gap-3 text-xs md:text-sm">
                <span className="rounded-full bg-white/10 px-3 py-1">
                  北海道札幌市拠点
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  1973年創業
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1">
                  建具工事業許可取得
                </span>
              </div>

              <div className="mt-6">
                <Link
                  href="/recruit"
                  className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-primary shadow-lg shadow-black/40 hover:bg-primary-light"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">
                    →
                  </span>
                  <span>採用情報を見る</span>
                </Link>
              </div>
            </div>

            <div className="relative hidden h-full items-end justify-end md:flex">
              <span className="pointer-events-none select-none text-5xl font-bold tracking-[0.25em] text-white/10 md:text-7xl">
                WORK&nbsp;WITH&nbsp;US
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
