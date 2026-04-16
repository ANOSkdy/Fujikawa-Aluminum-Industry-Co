import Link from "next/link";
import { getActiveRecruitPositions } from "@/lib/airtable";

export default async function RecruitPage() {
  const positions = await getActiveRecruitPositions(50);

  return (
    <div className="pb-16">
      <div className="mx-auto max-w-6xl px-4 pt-10 space-y-10">
        {/* ページタイトル */}
        <header className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            Recruit
          </p>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
            採用情報
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 md:text-base">
            株式会社藤川アルミ工業では、共に働く仲間を随時募集しています。
            募集状況や業務内容の詳細につきましては、お問い合わせください。
          </p>
        </header>

        {/* 採用ポジション一覧 */}
        <section className="space-y-6">
          {positions.length === 0 ? (
            <div className="rounded-xl border border-[#9eb9df] bg-white p-8 text-center shadow-sm">
              <p className="text-sm text-slate-600">
                現在、掲載中の募集情報はありません。
              </p>
              <p className="mt-2 text-sm text-slate-600">
                採用に関するお問い合わせは、下記よりご連絡ください。
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark"
              >
                お問い合わせページへ
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {positions.map((p) => {
                const f = p.fields;
                const slug = f.slug;
                const url = slug ? `/recruit/${slug}` : undefined;

                const employmentType = f.employment_type ?? "正社員";
                const location = f.location ?? "北海道札幌市白石区";
                const workTime = f.work_time ?? "";
                const holiday = f.holiday ?? "";
                const salaryMin = f.salary_min;
                const salaryMax = f.salary_max;
                const salaryUnit =
                  f.salary_unit === "hourly"
                    ? "円／時"
                    : f.salary_unit === "monthly"
                    ? "円／月"
                    : "";

                const salaryText =
                  salaryMin != null && salaryMax != null
                    ? `${salaryMin.toLocaleString()}〜${salaryMax.toLocaleString()}${salaryUnit}`
                    : salaryMin != null
                    ? `${salaryMin.toLocaleString()}${salaryUnit}〜`
                    : "";

                const Wrapper: React.FC<{ children: React.ReactNode }> = ({
                  children,
                }) =>
                  url ? (
                    <Link href={url} className="block h-full">
                      {children}
                    </Link>
                  ) : (
                    <>{children}</>
                  );

                return (
                  <Wrapper key={p.id}>
                    <article className="flex h-full flex-col justify-between rounded-xl border border-[#9eb9df] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wide text-primary">
                          <span className="inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                            {employmentType}
                          </span>
                          <span className="text-xs text-slate-600">
                            {location}
                          </span>
                        </div>
                        <h2 className="text-base font-semibold text-primary">
                          {f.title}
                        </h2>
                        {f.description && (
                          <p className="text-xs leading-relaxed text-slate-700 line-clamp-3">
                            {f.description}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 text-[11px] text-slate-600">
                        <div className="space-y-1">
                          {salaryText && (
                            <div>
                              <span className="font-semibold text-primary">
                                給与
                              </span>
                              <span className="ml-1">{salaryText}</span>
                            </div>
                          )}
                          {workTime && (
                            <div>
                              <span className="font-semibold text-primary">
                                勤務時間
                              </span>
                              <span className="ml-1">{workTime}</span>
                            </div>
                          )}
                          {holiday && (
                            <div>
                              <span className="font-semibold text-primary">
                                休日
                              </span>
                              <span className="ml-1">{holiday}</span>
                            </div>
                          )}
                        </div>
                        {url && (
                          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                            →
                          </span>
                        )}
                      </div>
                    </article>
                  </Wrapper>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
