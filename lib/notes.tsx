import { Paging } from "@/app/blog/articles";
import { PageSketch } from "@/app/blog/sketches";

export const notes = [
  {
    slug: "paged-attention",
    Content: Paging,
    preview: <PageSketch />,
    topic: "LLM inference",
    title: "How does PagedAttention work?",
    description: "What does your OS have to do with serving an LLM? Follow one prompt from its first attention head to the block table in vLLM.",
  },
] as const;
