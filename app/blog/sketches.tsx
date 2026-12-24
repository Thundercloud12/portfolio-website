import { ArrowDown } from "lucide-react";

export function MemoryWall() {
  // On a log scale, a constant growth factor per two years gives a straight line.
  const y = (factor: number) => 208 - 70 * Math.log10(factor);
  return (
    <figure>
      <div className="sketch">
        <div>How far does each get in 10 years?</div>
        <svg viewBox="0 0 424 255" className="w-full text-[21px]" role="img"
          aria-label="Starting together at 1 times, peak compute grows to 243 times and DRAM bandwidth to about 10.5 times over ten years at the study’s average growth rates.">
          {[1, 10, 100].map(factor => (
            <g key={factor}>
              <text x="47" y={y(factor) + 5} textAnchor="end">{factor}×</text>
              <path d={`M55 ${y(factor)} H360`} stroke="#8393a6" strokeDasharray="4 5" />
            </g>
          ))}
          <path d="M55 14 V208 H360" fill="none" stroke="currentColor" strokeWidth="2" />
          {[0, 2, 4, 6, 8, 10].map(year => (
            <text key={year} x={55 + 30 * year} y="229" textAnchor="middle">{year}</text>
          ))}
          <text x="205" y="251" textAnchor="middle">Years</text>
          {[
            { name: "Peak compute", rate: 3, color: "#ab3022", labelY: 24 },
            { name: "DRAM bandwidth", rate: 1.6, color: "#225691", labelY: 184 },
          ].map(({ name, rate, color, labelY }) => (
            <g key={name} fill={color}>
              <path d={`M55 208 L355 ${y(rate ** 5)}`} stroke={color} strokeWidth="3" />
              {Array.from({ length: 6 }, (_, step) => (
                <circle key={step} cx={55 + 60 * step} cy={y(rate ** step)} r="4" />
              ))}
              <text x="160" y={labelY}>{name}</text>
              <text x="363" y={y(rate ** 5) + 5}>{Number((rate ** 5).toFixed(1))}×</text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption>
        Both start at 1×. Each step up the vertical axis means 10× growth.
        These lines illustrate the average two-year growth rates reported in{" "}
        <a href="https://arxiv.org/pdf/2403.14123">AI and Memory Wall</a>.
      </figcaption>
    </figure>
  );
}

export function AttentionSketch() {
  return (
    <figure>
      <div className="sketch" role="img" aria-label="In one attention head, the new token Paris produces a query, key and value. The query scores all keys, including its own. The scores weight the values. Keys and values stay in the cache.">
        <div>One head, one layer</div>
        <div className="my-3">The capital of France is <mark>Paris</mark></div>
        <div className="grid grid-cols-3 gap-2">
          {["Q", "K", "V"].map((label, i) => (
            <div key={label}>
              <ArrowDown className="mx-auto mb-1" />
              <span className={["idle", "yellow", "blue"][i]}>{label}₆</span>
            </div>
          ))}
        </div>
        <div className="flex justify-end my-2">
          <span className="w-2/3 ink">↓ save these two ↓</span>
        </div>
        <div className="grid grid-cols-6 gap-1">
          {["K", "V"].map((name) =>
            Array.from({ length: 6 }, (_, index) => (
              <span key={name + index} className={name === "K" ? "yellow" : "blue"}>
                {name}{index + 1}
              </span>
            ))
          )}
        </div>
        <div className="mt-4">Q₆ scores the keys</div>
        <ArrowDown className="mx-auto" />
        <div className="ink">Mix the values using those scores</div>
      </div>
      <figcaption>Each little box holds a vector. The yellow and blue rows are the KV cache for this head.</figcaption>
    </figure>
  );
}

export function BatchSketch() {
  return (
    <figure>
      <div className="sketch" role="img" aria-label="In a fixed batch A finishes after step two and its lane is idle for steps three and four. In a continuous batch C takes its place while B continues.">
        {["Fixed batch", "Continuous batch"].map((label, index) => (
          <div key={label} className="grid grid-cols-4 gap-1 mb-4">
            <div className="col-span-4">{label}</div>
            {["A", "A", index ? "C" : "idle", index ? "C" : "idle", "B", "B", "B", "B"].map((id, i) => (
              <span key={i} className={{ A: "yellow", B: "blue", C: "green", idle: "idle" }[id]}>{id}</span>
            ))}
          </div>
        ))}
        <div className="ink">Time moves this way →</div>
      </div>
      <figcaption>Each column is one scheduling step. A finishes early. C is already waiting.</figcaption>
    </figure>
  );
}

export const exampleTokens = "The capital of France is Paris in Western Europe".split(" ");

export function PageSketch({ count = 6 }: { count?: number }) {
  const slots = [3, 1, 2];
  const table = slots.slice(0, Math.ceil(count / 4));
  const colors = ["yellow", "blue", "green"];
  return (
    <div className="sketch">
      <div>Tokens in order</div>
      <div className="flex flex-wrap gap-2 justify-center mt-2">
        {table.map((slot, i) => (
          <span key={slot} className={colors[i]}>
            {exampleTokens.slice(i * 4, Math.min(count, i * 4 + 4)).join(" ")}
          </span>
        ))}
      </div>
      <div className="flex items-center justify-center gap-2 my-3">
        <ArrowDown /> Block table [{table.join(", ")}] <ArrowDown />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[1, 2, 3].map(slot => {
          const block = table.indexOf(slot);
          const start = block * 4;
          return (
            <div key={slot}>Slot {slot}
              <span className={block < 0 ? "idle" : colors[block]}>
                {block < 0 ? "free" : Array.from({ length: 4 }, (_, offset) => (
                  <span key={offset} className="block">
                    {start + offset < count ? exampleTokens[start + offset] : "·"}
                  </span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
      <div className="ink mt-4">Read in this order → {table.join(" → ")}</div>
    </div>
  );
}
