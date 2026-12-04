import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, Users, Sparkles, User, Lightbulb } from "lucide-react";
import { getArtifact } from "@/data/artifacts";
import { ArtifactThumb } from "@/components/ArtifactCard";

export const Route = createFileRoute("/artifacts/$slug")({
  loader: ({ params }) => {
    const artifact = getArtifact(params.slug);
    if (!artifact) throw notFound();
    return { artifact };
  },
  head: ({ loaderData }) => {
    const a = loaderData?.artifact;
    const title = a ? `${a.title} – Pavan Kumar Seethamsetty` : "Artifact not found";
    return {
      meta: [
        { title },
        { name: "description", content: a?.summary ?? "" },
        { property: "og:title", content: title },
        { property: "og:description", content: a?.summary ?? "" },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <h1 className="text-2xl font-bold text-primary">Artifact not found</h1>
      <Link to="/artifacts" className="mt-4 inline-block text-accent-strong underline">Back to artifacts</Link>
    </div>
  ),
  component: ArtifactDetail,
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-7 shadow-soft">
      <h2 className="mb-3 text-xl font-semibold text-primary">{title}</h2>
      <div className="leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

// Renders *italic* parts and turns URLs into links (used for APA references).
function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*|https?:\/\/\S+)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return <em key={i}>{part.slice(1, -1)}</em>;
        if (/^https?:\/\//.test(part))
          return (
            <a key={i} href={part} target="_blank" rel="noreferrer" className="break-all text-accent-strong underline">
              {part}
            </a>
          );
        return part;
      })}
    </>
  );
}

function GlanceItem({ icon: Icon, label, children }: { icon: typeof Users; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent-strong">
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-accent-strong">{label}</p>
        <div className="mt-0.5 text-sm leading-relaxed text-primary">{children}</div>
      </div>
    </div>
  );
}

function ArtifactDetail() {
  const { artifact: a } = Route.useLoaderData();
  return (
    <article className="mx-auto max-w-4xl px-5 py-12">
      <Link to="/artifacts" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        <ArrowLeft className="h-4 w-4" /> All artifacts
      </Link>
      <div className="animate-fade-up">
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-strong">{a.tag}</span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-primary sm:text-4xl">{a.title}</h1>
        <div className="mt-8 aspect-[16/7] overflow-hidden rounded-2xl"><ArtifactThumb artifact={a} /></div>
      </div>

      <section aria-label="At a glance" className="mt-8 rounded-2xl border border-accent-strong/30 bg-muted p-6">
        <h2 className="mb-4 text-lg font-semibold text-primary">At a Glance</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <GlanceItem icon={Users} label="Who it's for">{a.audience}</GlanceItem>
          <GlanceItem icon={User} label="My contribution">{a.myRole}</GlanceItem>
          <GlanceItem icon={Sparkles} label="Skills it shows">
            <ul className="mt-1 flex flex-wrap gap-1.5">
              {a.skills.map((s) => <li key={s} className="rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium">{s}</li>)}
            </ul>
          </GlanceItem>
          <GlanceItem icon={Lightbulb} label="Lesson learned">{a.lessonLearned}</GlanceItem>
        </div>
      </section>

      <div className="mt-6 grid gap-6">
        <Block title="Introduction"><p>{a.introduction}</p></Block>
        <Block title="Description"><p>{a.description}</p></Block>
        <Block title="Objective"><p>{a.objective}</p></Block>
        <Block title="Process">
          <ol className="list-decimal space-y-1 pl-5">{a.process.map((p) => <li key={p}>{p}</li>)}</ol>
        </Block>
        {a.table && (
          <Block title={a.table.title}>
            {a.table.intro && <p className="mb-4">{a.table.intro}</p>}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr>{a.table.columns.map((c) => <th key={c} className="border-b-2 border-border px-3 py-2 font-semibold text-primary">{c}</th>)}</tr>
                </thead>
                <tbody>
                  {a.table.rows.map((r, i) => (
                    <tr key={i} className="align-top">
                      {r.map((cell, j) => <td key={j} className="border-b border-border px-3 py-2">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
        )}
        {a.screenshots && a.screenshots.length > 0 && (
          <Block title="Screenshots">
            <div className="grid gap-5">
              {a.screenshots.map((s) => (
                <figure key={s.src}>
                  <img src={s.src} alt={s.caption} loading="lazy" className="w-full rounded-lg border border-border" />
                  <figcaption className="mt-2 text-sm">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </Block>
        )}
        <Block title="Tools and Technologies Used">
          <ul className="flex flex-wrap gap-2">
            {a.tools.map((t) => <li key={t} className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-primary">{t}</li>)}
          </ul>
        </Block>
        <Block title="Value Proposition"><p>{a.valueProposition}</p></Block>
        <Block title="Unique Value"><p>{a.uniqueValue}</p></Block>
        <Block title="Relevance"><p>{a.relevance}</p></Block>
        {a.link && (
          <Block title="View the Work">
            {a.link.embed && a.link.url.endsWith(".mp4") ? (
              <video src={a.link.url} controls playsInline preload="metadata" poster={a.image} className="w-full rounded-lg border border-border bg-black" />
            ) : a.link.embed ? (
              <div className="space-y-3">
                <iframe src={a.link.url} title={a.title} style={{ height: a.link.height ?? 600 }} className="w-full rounded-lg border border-border" />
                <a href={a.link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-accent-strong underline">
                  {a.link.label} in a new tab <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            ) : (
              <a href={a.link.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 font-semibold text-accent-foreground hover:bg-accent-strong">
                {a.link.label} <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </Block>
        )}
        {a.references && a.references.length > 0 && (
          <Block title="References">
            <ul className="space-y-3">
              {a.references.map((r) => (
                <li key={r} className="pl-8 -indent-8 break-words">
                  <RichText text={r} />
                </li>
              ))}
            </ul>
          </Block>
        )}
      </div>
    </article>
  );
}
