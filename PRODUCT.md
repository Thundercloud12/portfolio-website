# Product

<!-- impeccable:product-schema 1 -->

## Platform 

web

## Users

Primary audience is recruiters and hiring managers, specifically for backend-focused roles centered on Golang, cloud computing, and AWS. The portfolio is being read as a fast evaluative artifact, not a long-form pitch to freelance clients.

## Product Purpose

A personal portfolio for Keerthan Poojary that gets him hired into backend/Golang/cloud roles. Success means a recruiter can, within a short skim, come away convinced he can build high-performance, production-grade backend systems at scale.

## Positioning

The differentiator is high-performance backend engineering plus cloud computing (Golang, AWS), not generalist full-stack breadth or GenAI-wrapper work. This is a recent repositioning: prior framing (see Evidence on Hand) leaned on GenAI/ML/LangChain and FastAPI/Python — that content has not yet been updated to reflect the Golang/AWS/cloud emphasis this audience decision implies.

## Operating Context

Single-page portfolio site (Next.js App Router) with sections: hero, tech stack ("Six Paths" character gallery), experience chronicle, selected projects, contact CTA. Content is sourced from `lib/data.json` (profile, stack, experience, projects, socials).

## Capabilities and Constraints

- Built with Next.js 16, React 19, Tailwind CSS 4, TypeScript.
- Fonts: Playfair Display (display serif), Inter (body), Space Mono (labels/mono accents).
- Current `lib/data.json` content (bio, specialty, stack list, project tags) is GenAI/ML/FastAPI-weighted and does not yet contain Golang or AWS/cloud evidence — this is a known gap between stated positioning and current proof, not a fact to be papered over with fabricated claims.
- Real experience on record: Jarnox (Software Intern, FinTech backend/trading systems, Python/FastAPI/C++/PostgreSQL) and TSEC Developers Club (frontend contributor). Real projects on record: RELIX (LLM-to-SQL analytics engine) and Devs-Network (real-time dev collaboration platform).

## Brand Commitments

- Name: Keerthan Poojary / brand handle "keerthan.tech".
- Visual identity includes an intentional Naruto "Six Paths of Pain" motif (see `public/six-paths.png`, `pain-hero.png`, `amegakure-pain.png`) — the user has confirmed this is deliberate personal branding, not incidental, and must be preserved in future design work rather than treated as disposable.
- Existing tone: editorial, high-contrast, cream/black/red palette with serif display type — a considered "divine order" aesthetic (see page title "Divine Order Portfolio"), not a generic template look.

## Evidence on Hand

- Real work history: Jarnox (Aug 2025–present) and TSEC Developers Club (Jul 2025–present), with concrete highlights in `lib/data.json`.
- Real shipped projects: RELIX (relix.keerthanpoojary.tech) and Devs-Network (devs-network.vercel.app), both with live links.
- No Golang or AWS/cloud project evidence currently exists in the codebase or data file. Future work must not invent Golang/AWS projects, employers, or metrics to fill this gap — the absence should be surfaced to the user as a content gap to close with real material, not designed around with fabricated proof.

## Product Principles

1. Recruiter-first scanability: the hero and stack sections must let a backend/Golang/AWS-focused recruiter judge fit within seconds.
2. Preserve the Six Paths motif and the editorial cream/black/red identity as a deliberate, non-negotiable brand element.
3. Never fabricate skills, employers, or projects to match the stated positioning — content gaps (e.g. missing Golang/AWS proof) are flagged, not faked.
4. Content truth lives in `lib/data.json`; design work should treat it as the single source of profile/experience/project data.
