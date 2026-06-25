import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check } from "lucide-react";
import { clsx } from "clsx";

export function SectionHeading({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={clsx("mb-7 max-w-3xl", center && "mx-auto text-center")}>
      <div className={clsx("flex items-center gap-3", center && "justify-center")}>
        <span className="flex w-5 flex-col gap-[3px]" aria-hidden="true">
          <span className="h-0.5 w-5 bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
          <span className="h-0.5 w-3.5 bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
          <span className="h-0.5 w-5 bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
        </span>
        <h2 className="text-balance text-xl font-bold tracking-tight text-white sm:text-[22px]">{title}</h2>
      </div>
      {text && <p className={clsx("mt-2.5 max-w-2xl text-sm leading-7 text-slate-400", center && "mx-auto")}>{text}</p>}
    </div>
  );
}

export function IconBox({ icon: Icon, tone = "blue" }: { icon: LucideIcon; tone?: "blue" | "cyan" | "violet" }) {
  const tones = { blue: "from-blue-500/30 text-blue-300", cyan: "from-cyan-500/30 text-cyan-300", violet: "from-violet-500/30 text-violet-300" };
  return <div className={clsx("relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br to-transparent shadow-glow after:absolute after:inset-1 after:rounded-lg after:border after:border-white/[.04]", tones[tone])}><Icon className="relative z-10 h-[22px] w-[22px]" /></div>;
}

export function MetricCard({ value, label, note, icon: Icon }: { value: string; label: string; note?: string; icon?: LucideIcon }) {
  return (
    <div className="glass glass-hover tech-corner min-h-[118px] rounded-xl p-5">
      <div className="relative z-10 flex items-center gap-4">
        {Icon && <IconBox icon={Icon} />}
        <div>
          <div className="metric-value text-[30px] font-black leading-none tracking-tight">{value}</div>
          <div className="mt-2 text-sm font-semibold text-white">{label}</div>
          {note && <div className="mt-1 text-xs leading-5 text-slate-500">{note}</div>}
        </div>
      </div>
    </div>
  );
}

export function FeatureCard({ icon: Icon, title, text, items, tone = "blue", horizontalHeader = false, art }: { icon: LucideIcon; title: string; text?: string; items?: string[]; tone?: "blue" | "cyan" | "violet"; horizontalHeader?: boolean; art?: React.ReactNode }) {
  return (
    <article className="glass glass-hover tech-corner h-full overflow-hidden rounded-xl p-5">
      <div className="relative z-10">
      {horizontalHeader ? (
        <div className="flex items-center gap-3">
          <IconBox icon={Icon} tone={tone} />
          <h3 className="text-[17px] font-bold text-white">{title}</h3>
        </div>
      ) : (
        <><IconBox icon={Icon} tone={tone} /><h3 className="mt-4 text-[17px] font-bold text-white">{title}</h3></>
      )}
      {text && <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>}
      {items && <ul className="mt-4 space-y-2">{items.map((item) => <li key={item} className="flex gap-2 text-[13px] leading-5 text-slate-300"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />{item}</li>)}</ul>}
      {art}
      </div>
    </article>
  );
}

export function SpriteIcon({ sheet = "line", col, row, className }: { sheet?: "line" | "3d"; col: number; row: number; className?: string }) {
  const columns = sheet === "line" ? 6 : 5;
  const rows = sheet === "line" ? 5 : 4;
  return (
    <span
      aria-hidden="true"
      className={clsx("block bg-no-repeat", className)}
      style={{
        backgroundImage: `url('/assets/icons/tech-${sheet === "line" ? "line" : "3d"}-icons-sheet.png')`,
        backgroundSize: `${columns * 100}% ${rows * 100}%`,
        backgroundPosition: `${(col / (columns - 1)) * 100}% ${(row / (rows - 1)) * 100}%`,
      }}
    />
  );
}

export function Tags({ items }: { items: string[] }) {
  return <div className="flex flex-wrap gap-2">{items.map((item) => <span className="tag" key={item}>{item}</span>)}</div>;
}

export function CTA({ href, children, secondary = false, disabled = false }: { href: string; children: React.ReactNode; secondary?: boolean; disabled?: boolean }) {
  const classes = secondary ? "btn-secondary" : "btn-primary";
  if (disabled) return <span className={clsx(classes, "cursor-not-allowed opacity-55")}>{children}</span>;
  return <Link href={href} className={classes}>{children}<ArrowRight className="h-4 w-4" /></Link>;
}
