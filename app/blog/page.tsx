import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { notes } from "@/lib/notes";
import { SITE_URL } from "@/lib/site";

const title = "Field Notes";
const description = "Illustrated notes on GPU architecture, backend systems and LLM inference.";
export const metadata = {
  title, description,
  alternates: { canonical: "/blog" },
  openGraph: { title, description, type: "website", url: SITE_URL + "/blog" },
  twitter: { title, description, card: "summary_large_image" },
};

export default function Blog() {
  return (
    <div className="max-w-5xl mx-auto">
      <header className="pt-14 md:pt-20 pb-8 flex flex-wrap gap-6 justify-between items-end border-b border-black">
        <h1 className="font-display-lg">Field Notes<span className="text-[#b41d11]">.</span></h1>
        <Link href="/#reading" className="flex items-center gap-2 mb-2 hover:text-[#b41d11]"><BookOpen size={18}/> Reading list</Link>
      </header>
      {notes.map((note) => (
        <Link key={note.slug} href={`/blog/${note.slug}`}
          className="group grid md:grid-cols-[46%_1fr] gap-7 md:gap-12 items-center py-10 border-b border-black/20">
          <div className="paper p-5 sm:p-8 group-hover:-rotate-1 transition-transform">
            {note.preview}
          </div>
          <div>
            <div className="font-label-sm uppercase text-[#b41d11] mb-4">{note.topic}</div>
            <h2 className="font-headline-lg group-hover:text-[#b41d11]">{note.title}</h2>
            <p className="font-body-md text-[#444748] my-5">{note.description}</p>
            <span className="inline-flex items-center gap-3 font-semibold">Read note <ArrowRight size={18} /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
