import { getVehicles, getAttachmentUrl } from "@/lib/airtable";

export default async function ServicePage() {
  const works = await getVehicles(60);

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-10 space-y-12">
        {/* ページタイトル */}
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Works
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            事業案内・施工実績
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 md:text-base">
            アルミサッシ加工・取付から建具工事まで、これまでの施工事例をご紹介します。
          </p>
        </header>

        {/* 上部カラーバンド */}
        <section className="rounded-[32px] border border-[#d5e3ff] bg-white shadow-sm">
          <div className="relative h-64 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0d1b3e] to-[#0047AB] md:h-80">
            <div className="flex h-full items-center justify-center">
              <span className="pointer-events-none select-none text-4xl font-bold tracking-[0.2em] text-white/10 md:text-6xl">
                WORKS
              </span>
            </div>
          </div>
        </section>

        {/* 施工実績一覧 */}
        <section className="space-y-6">
          <header className="space-y-2">
            <h2 className="border-l-4 border-primary pl-3 text-xl font-bold">
              施工実績一覧
            </h2>
            <p className="text-sm text-slate-600">
              ビル用・住宅用サッシの取付や建具工事など、さまざまな施工に対応しています。
            </p>
          </header>

          {works.length === 0 ? (
            <p className="text-sm text-slate-500">
              施工実績の掲載準備中です。詳しくはお問い合わせください。
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {works.map((v) => {
                const f = v.fields;
                const imageSrc = getAttachmentUrl(f.image_url);
                const type = f.vehicle_type ?? "施工";
                const description = f.description;

                return (
                  <article
                    key={v.id}
                    className="flex flex-col overflow-hidden rounded-xl border border-[#9eb9df] bg-white shadow-sm"
                  >
                    <div className="relative h-40 bg-slate-200">
                      {imageSrc ? (
                        <img
                          src={imageSrc}
                          alt={f.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-xs text-slate-500">
                          施工イメージ
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                          {type}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-semibold text-primary">
                        {f.name}
                      </h3>
                      {description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-700">
                          {description}
                        </p>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
