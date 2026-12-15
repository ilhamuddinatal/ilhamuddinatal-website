import { Building2, GraduationCap, Hammer, Wallet } from "lucide-react";
import { getDict, isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageShell, Reveal } from "@/components/ui";
import { SpotlightCard, TiltCard } from "@/components/effects";
import { bi, plannedProjects, profileTexts, type PlannedProject } from "@/lib/profile";
import { getCmsProjects, pick } from "@/lib/cms";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMeta(locale, "/projects", getDict(locale).projects.heading) : {};
}

const icons = { campus: GraduationCap, properties: Building2, finance: Wallet } as const;

/** Elegant CSS/SVG dashboard mockup placeholder — not a fake screenshot. */
function Mockup({ project }: { project: PlannedProject }) {
  const Icon = icons[project.icon];
  return (
    <div
      className="relative overflow-hidden rounded-2xl ring-1 ring-white/12"
      style={{ background: `linear-gradient(145deg, #0b1728, ${project.accent}26)` }}
      aria-hidden
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ms-3 h-2.5 w-28 rounded-full bg-white/15" />
      </div>
      <div className="grid grid-cols-[64px_1fr] gap-3 p-4" dir="ltr">
        <div className="space-y-2">
          <span className="grid size-11 place-items-center rounded-xl" style={{ background: `${project.accent}2e`, color: project.accent }}>
            <Icon size={22} />
          </span>
          {[0.9, 0.7, 0.8, 0.6].map((w, i) => (
            <span key={i} className="block h-2.5 rounded-full bg-white/12" style={{ width: `${w * 100}%` }} />
          ))}
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-xl bg-white/6 p-3 ring-1 ring-white/10">
                <span className="block h-2 w-3/4 rounded-full bg-white/15" />
                <span className="mt-2 block h-3.5 w-1/2 rounded-full" style={{ background: project.accent }} />
              </div>
            ))}
          </div>
          <svg viewBox="0 0 300 90" className="w-full rounded-xl bg-white/4 ring-1 ring-white/10" role="presentation">
            <polyline
              points="8,72 48,58 88,64 128,38 168,46 208,24 248,32 292,12"
              fill="none" stroke={project.accent} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            />
            <polyline
              points="8,80 48,74 88,76 128,60 168,64 208,48 248,52 292,36"
              fill="none" stroke="rgba(255,255,255,.28)" strokeWidth="2" strokeLinecap="round"
            />
          </svg>
          <div className="space-y-2">
            {[0.95, 0.8, 0.88].map((w, i) => (
              <span key={i} className="block h-2.5 rounded-full bg-white/10" style={{ width: `${w * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default async function Projects({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (isLocale(raw) ? raw : "en") as Locale;
  const t = getDict(locale);
  const L = (v: { en: string; ps: string }) => bi(locale, v);
  // Only approved+published projects come back from Supabase (RLS).
  const cmsProjects = await getCmsProjects();
  const publishedSlugs = new Set(cmsProjects.map((p) => p.slug));
  const planned = plannedProjects.filter((p) => !publishedSlugs.has(p.slug));

  return (
    <PageShell title={t.projects.heading} intro={L(profileTexts.plannedNote)}>
      <div className="space-y-8">
        {cmsProjects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.05}>
            <SpotlightCard className="glass overflow-hidden rounded-[2rem] p-7 sm:p-9">
              {project.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.image_url} alt={project.title} className="mb-6 h-64 w-full rounded-2xl object-cover ring-1 ring-white/12" loading="lazy" />
              ) : null}
              <p className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3.5 py-1 text-sm font-extrabold text-emerald-300 ring-1 ring-emerald-400/40">
                {project.status.replace("_", " ")}
              </p>
              <h2 className="mt-4 text-2xl font-black tracking-wide sm:text-3xl" dir="ltr">{project.title}</h2>
              {pick(locale, project.description_en, project.description_ps) ? (
                <p className="mt-3 leading-relaxed text-soft">{pick(locale, project.description_en, project.description_ps)}</p>
              ) : null}
              {project.technologies.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2" dir="ltr">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-sm font-semibold ring-1 ring-white/12">{tech}</span>
                  ))}
                </div>
              )}
              {(locale === "ps" ? project.features_ps : project.features_en).length > 0 && (
                <ul className="mt-5 list-disc space-y-1.5 ps-5 text-soft">
                  {(locale === "ps" ? project.features_ps : project.features_en).map((f) => <li key={f}>{f}</li>)}
                </ul>
              )}
              <div className="mt-6 flex flex-wrap gap-3">
                {project.live_demo_url ? (
                  <a href={project.live_demo_url} target="_blank" rel="noreferrer"
                    className="glow inline-flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 font-bold text-navy-950">
                    {locale === "ps" ? "ژوندۍ بېلګه" : "Live demo"}
                  </a>
                ) : null}
                {project.github_url ? (
                  <a href={project.github_url} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-bold ring-1 ring-white/25 hover:text-accent">
                    GitHub
                  </a>
                ) : null}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
        {planned.map((project, i) => {
          const Icon = icons[project.icon];
          return (
            <Reveal key={project.slug} delay={i * 0.05}>
              <SpotlightCard className="glass overflow-hidden rounded-[2rem] p-7 sm:p-9">
                <div className="grid items-start gap-8 lg:grid-cols-2">
                  <div>
                    <p className="inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-sm font-extrabold ring-1"
                      style={{ background: `${project.accent}1f`, color: project.accent, ["--tw-ring-color" as string]: `${project.accent}66` }}>
                      <Hammer size={14} aria-hidden /> {L(project.status)}
                    </p>
                    <h2 className="mt-4 flex items-center gap-3 text-2xl font-black tracking-wide sm:text-3xl" dir="ltr">
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl" style={{ background: `${project.accent}26`, color: project.accent }}>
                        <Icon size={24} aria-hidden />
                      </span>
                      {project.title}
                    </h2>
                    <p className="mt-3 leading-relaxed text-soft">{L(project.purpose)}</p>
                    <p className="mt-2 text-sm leading-relaxed text-soft">{L(project.design)}</p>

                    <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wider text-accent">{L(profileTexts.plannedTech)}</h3>
                    <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
                      {project.tech.map((tech) => (
                        <span key={tech} className="rounded-full bg-white/5 px-3 py-1 text-sm font-semibold ring-1 ring-white/12">{tech}</span>
                      ))}
                    </div>

                    <h3 className="mt-6 text-sm font-extrabold uppercase tracking-wider text-accent">{L(profileTexts.plannedModules)}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.modules.map((m) => (
                        <span key={m.en} className="rounded-full bg-accent/8 px-3 py-1 text-sm font-medium text-white/85 ring-1 ring-accent/25">{L(m)}</span>
                      ))}
                    </div>
                  </div>
                  <TiltCard>
                    <Mockup project={project} />
                  </TiltCard>
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>
    </PageShell>
  );
}
