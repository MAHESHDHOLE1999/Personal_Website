/** A quiet, syntax-tinted code listing used on the "system" side of the hero split. */
const lines: [string, string][][] = [
  [["c", "// orders.controller.ts"]],
  [["k", "export async function "], ["f", "createOrder"], ["p", "(req, res) {"]],
  [["p", "  "], ["k", "const "], ["p", "buyer = "], ["k", "await "], ["f", "authenticate"], ["p", "(req);"]],
  [["p", "  "], ["k", "const "], ["p", "items = "], ["k", "await "], ["f", "checkStock"], ["p", "(req.body.items);"]],
  [["p", ""]],
  [["p", "  "], ["k", "const "], ["p", "order = "], ["k", "await "], ["p", "Orders."], ["f", "create"], ["p", "({"]],
  [["p", "    buyer: buyer.id,"]],
  [["p", "    items,"]],
  [["p", "    locale: req."], ["f", "language"], ["p", ", "], ["c", "// en | ar"]],
  [["p", "  });"]],
  [["p", ""]],
  [["p", "  res."], ["f", "status"], ["p", "("], ["n", "201"], ["p", ")."], ["f", "json"], ["p", "(order);"]],
  [["p", "}"]],
];

const tone: Record<string, string> = {
  c: "text-[#6f776d]",
  k: "text-accent",
  f: "text-fg",
  p: "text-muted",
  n: "text-[#e8c07d]",
};

export default function CodePanel() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-surface [container-type:size]" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgb(245_245_240/0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgb(245_245_240/0.035)_1px,transparent_1px)] bg-[size:2.5em_2.5em]" />
      <pre className="absolute left-[7%] top-[11%] font-mono text-[clamp(9px,2.3cqw,14px)] leading-[1.9]">
        {lines.map((l, i) => (
          <div key={i} className="flex">
            <span className="mr-[1.6em] w-[1.5em] select-none text-right text-[#454d44]">{i + 1}</span>
            <code>
              {l.map(([t, s], j) => (
                <span key={j} className={tone[t]}>{s}</span>
              ))}
            </code>
          </div>
        ))}
      </pre>
    </div>
  );
}
