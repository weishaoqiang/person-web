import { Tags } from "@/components/ui";

export function PageHero({ eyebrow, title, subtitle, text, tags, visual }: { eyebrow: string; title: string; subtitle: string; text: string; tags?: string[]; visual?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-blue-400/10 py-12 sm:py-16">
      <div className="grid-mask absolute inset-0 opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(37,99,235,.18),transparent_30%)]" />
      <div className="shell relative grid min-h-[500px] items-center gap-10 lg:grid-cols-[.88fr_1.12fr]">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-[52px]">{title}</h1>
          <h2 className="mt-4 max-w-2xl text-lg font-semibold leading-8 text-slate-200 sm:text-[22px]">{subtitle}</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">{text}</p>
          {tags && <div className="mt-6"><Tags items={tags} /></div>}
        </div>
        {visual && <div>{visual}</div>}
      </div>
    </section>
  );
}
