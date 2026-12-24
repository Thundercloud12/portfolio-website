"use client";

import { useState } from "react";
import { exampleTokens, PageSketch } from "./sketches";

const captions = [
  "“is” and “Paris” take up two of the four spots in slot 1. Slot 2 is free.",
  "“in” goes right after “Paris” in slot 1. One spot left.",
  "“Western” fills the last spot in slot 1. The block table still reads [3, 1].",
  "“Europe” starts a new block in slot 2. The first eight words stay put.",
];

export default function CacheDemo() {
  const [step, setStep] = useState(0);
  const done = step === captions.length - 1;

  return (
    <figure>
      <PageSketch count={6 + step} />
      <div className="flex justify-center gap-3 mt-6">
        <button disabled={!step} onClick={() => setStep(step - 1)}>Back</button>
        <button onClick={() => setStep(done ? 0 : step + 1)}>
          {done ? "Start over" : `Add “${exampleTokens[6 + step]}”`}
        </button>
      </div>
      <figcaption aria-live="polite">{captions[step]}</figcaption>
    </figure>
  );
}
