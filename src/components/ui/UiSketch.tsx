import { cn } from "@/lib/utils";

/**
 * Neutral, designed interface compositions. They stand in where real screens are confidential or not yet
 * supplied, and never pretend to be screenshots: they contain no real data, names or numbers.
 */

const Bar = ({ w, className }: { w: string; className?: string }) => (
  <i className={cn("block h-[0.45em] rounded-full bg-[#2a312b]", className)} style={{ width: w }} />
);

const Chrome = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("flex flex-col overflow-hidden rounded-[0.9em] border border-line bg-surface shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8)]", className)}>
    <div className="flex items-center gap-[0.4em] border-b border-line px-[0.9em] py-[0.7em]">
      <span className="h-[0.5em] w-[0.5em] rounded-full bg-[#2a312b]" />
      <span className="h-[0.5em] w-[0.5em] rounded-full bg-[#2a312b]" />
      <span className="h-[0.5em] w-[0.5em] rounded-full bg-[#2a312b]" />
      <span className="ml-[0.8em] h-[1.1em] flex-1 rounded-full bg-bg" />
    </div>
    {children}
  </div>
);

function Storefront() {
  return (
    <Chrome className="absolute inset-[7%_7%_auto_7%]">
      <div className="flex items-center gap-[0.8em] px-[1.1em] py-[0.9em]">
        <span className="h-[1.1em] w-[3.6em] rounded-[0.3em] bg-fg/90" />
        <div className="ml-[0.6em] hidden gap-[0.8em] sm:flex">
          <Bar w="2.6em" />
          <Bar w="3.2em" />
          <Bar w="2.2em" />
        </div>
        <span className="ml-auto flex items-center gap-[0.15em] rounded-full border border-line p-[0.2em] font-display text-[0.62em] leading-none">
          <b className="rounded-full bg-accent px-[0.6em] py-[0.35em] font-medium text-bg">EN</b>
          <b className="px-[0.6em] py-[0.35em] font-medium text-muted" lang="ar">ع</b>
        </span>
      </div>
      <div className="mx-[1.1em] mb-[1em] grid grid-cols-[1.3fr_1fr] items-center gap-[1em] rounded-[0.6em] bg-raised p-[1.2em]">
        <div className="grid gap-[0.55em]">
          <Bar w="85%" className="h-[0.8em] bg-fg/80" />
          <Bar w="60%" className="h-[0.8em] bg-fg/80" />
          <Bar w="70%" className="mt-[0.3em]" />
          <span className="mt-[0.4em] h-[1.6em] w-[5.5em] rounded-full bg-accent" />
        </div>
        <div className="aspect-square rounded-[0.5em] bg-[radial-gradient(circle_at_60%_40%,#2f372f,#1a201b_70%)]" />
      </div>
      <div className="grid grid-cols-4 gap-[0.7em] px-[1.1em] pb-[1.2em]">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="grid gap-[0.45em]">
            <div className="aspect-[4/5] rounded-[0.45em] bg-raised" />
            <Bar w="90%" />
            <Bar w="45%" className="bg-accent/70" />
          </div>
        ))}
      </div>
    </Chrome>
  );
}

function Dashboard() {
  const bars = [42, 64, 50, 78, 58, 88, 70];
  return (
    <Chrome className="absolute inset-[7%_7%_auto_7%]">
      <div className="grid grid-cols-[3.2em_1fr]">
        <div className="grid content-start gap-[0.9em] border-r border-line px-[0.9em] py-[1.1em]">
          <span className="h-[1.3em] w-[1.3em] rounded-[0.35em] bg-accent" />
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={cn("h-[1.1em] w-[1.1em] rounded-[0.3em]", i === 0 ? "bg-fg/70" : "bg-[#2a312b]")} />
          ))}
        </div>
        <div className="grid gap-[0.9em] p-[1.1em]">
          <div className="flex items-center justify-between">
            <Bar w="7em" className="h-[0.8em] bg-fg/80" />
            <span className="flex items-center gap-[0.15em] rounded-full border border-line p-[0.2em] font-display text-[0.62em] leading-none">
              <b className="px-[0.6em] py-[0.35em] font-medium text-muted" lang="mr">म</b>
              <b className="rounded-full bg-accent px-[0.6em] py-[0.35em] font-medium text-bg">EN</b>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-[0.6em]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="grid gap-[0.5em] rounded-[0.5em] border border-line bg-raised p-[0.8em]">
                <Bar w="55%" />
                <Bar w="75%" className="h-[0.9em] bg-fg/70" />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1.4fr_1fr] gap-[0.6em]">
            <div className="flex h-[7.5em] items-end gap-[6%] rounded-[0.5em] border border-line bg-raised px-[0.9em] pb-[0.8em] pt-[1.4em]">
              {bars.map((h, i) => (
                <span key={i} className={cn("flex-1 rounded-t-[0.2em]", i === 5 ? "bg-accent" : "bg-[#2f372f]")} style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="grid content-start gap-[0.55em] rounded-[0.5em] border border-line bg-raised p-[0.8em]">
              {["bg-accent/80", "bg-[#2f372f]", "bg-accent/80", "bg-[#2f372f]"].map((c, i) => (
                <div key={i} className="flex items-center gap-[0.5em]">
                  <span className={cn("h-[0.6em] w-[0.6em] rounded-full", c)} />
                  <Bar w={`${70 - i * 8}%`} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Chrome>
  );
}

function HeroSketch() {
  return (
    <>
      <Chrome className="absolute left-[6%] right-[14%] top-[9%]">
        <div className="grid gap-[1.1em] p-[1.4em]">
          <div className="flex items-center gap-[0.8em]">
            <span className="h-[1em] w-[3em] rounded-[0.3em] bg-fg/90" />
            <div className="ml-auto flex gap-[0.7em]">
              <Bar w="2.4em" />
              <Bar w="2.4em" />
              <Bar w="2.4em" />
            </div>
          </div>
          <div className="grid gap-[0.6em] pt-[0.6em]">
            <Bar w="78%" className="h-[1.1em] bg-fg/85" />
            <Bar w="56%" className="h-[1.1em] bg-fg/85" />
            <Bar w="64%" className="mt-[0.4em]" />
          </div>
          <div className="flex gap-[0.6em]">
            <span className="h-[1.8em] w-[6em] rounded-full bg-accent" />
            <span className="h-[1.8em] w-[5em] rounded-full border border-line" />
          </div>
          <div className="grid grid-cols-3 gap-[0.6em] pt-[0.4em]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="grid gap-[0.45em] rounded-[0.5em] border border-line bg-raised p-[0.7em]">
                <span className="h-[1.2em] w-[1.2em] rounded-[0.3em] bg-[#2f372f]" />
                <Bar w="80%" />
                <Bar w="55%" />
              </div>
            ))}
          </div>
        </div>
      </Chrome>
      {/* The same interface at phone size: responsive by default. */}
      <div className="absolute bottom-[7%] right-[6%] w-[28%] overflow-hidden rounded-[1.1em] border border-line bg-surface p-[0.7em] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]">
        <div className="mx-auto mb-[0.8em] h-[0.35em] w-[30%] rounded-full bg-[#2a312b]" />
        <div className="grid gap-[0.45em]">
          <Bar w="90%" className="h-[0.7em] bg-fg/85" />
          <Bar w="70%" className="h-[0.7em] bg-fg/85" />
          <Bar w="80%" className="mt-[0.2em]" />
          <span className="mt-[0.3em] h-[1.4em] w-full rounded-full bg-accent" />
          <div className="mt-[0.3em] aspect-[4/3] rounded-[0.5em] bg-raised" />
          <Bar w="60%" />
        </div>
      </div>
    </>
  );
}

export default function UiSketch({ variant, className }: { variant: "hero" | "storefront" | "dashboard"; className?: string }) {
  return (
    // Sized with container units so the whole composition scales with its frame.
    <div className={cn("absolute inset-0 overflow-hidden bg-bg [container-type:size]", className)} aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(245_245_240/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(245_245_240/0.035)_1px,transparent_1px)] bg-[size:2.5em_2.5em]" />
      <div className="absolute inset-0 text-[clamp(7px,2.1cqw,15px)]">
        {variant === "hero" && <HeroSketch />}
        {variant === "storefront" && <Storefront />}
        {variant === "dashboard" && <Dashboard />}
      </div>
    </div>
  );
}
