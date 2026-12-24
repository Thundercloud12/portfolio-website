import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import reading from "@/lib/reading.json";
import { notes } from "@/lib/notes";

export default function ReadingSection() {
  return (
    <section id="reading" className="border-y border-black/15 py-section-gap px-margin-edge max-w-container-max mx-auto grid lg:grid-cols-[3fr_2fr] gap-16">
      <div>
        <span className="font-label-sm uppercase text-[#b41d11] flex gap-2 items-center mb-4">
          <BookOpen size={17} /> Reading list
        </span>
        <h2 className="font-headline-lg mb-8">On my shelf</h2>
        {reading.map((item) => (
          <a key={item.url} href={item.url} target="_blank" rel="noopener noreferrer"
            className="group flex gap-5 justify-between items-center border-t border-black/20 py-6 hover:text-[#b41d11]">
            <div>
              <div className="font-label-sm uppercase mb-3 text-[#555]">
                <span className="text-[#b41d11]">{item.status}</span> / {item.type}
              </div>
              <h3 className="text-xl font-semibold tracking-tight mb-1">{item.title}</h3>
              <p className="text-sm text-[#555]">{item.author}</p>
            </div>
            <ArrowUpRight className="shrink-0" />
          </a>
        ))}
      </div>
      <div>
        <span className="font-label-sm uppercase text-[#b41d11] block mb-4 leading-[17px]">Blog</span>
        <h2 className="font-headline-lg mb-8">Field Notes</h2>
        {notes.slice(0, 3).map((note) => (
          <Link key={note.slug} href={`/blog/${note.slug}`} className="flex items-center justify-between gap-4 border-t border-black/20 py-6 hover:text-[#b41d11]">
            <div>
              <div className="font-label-sm uppercase text-[#555] mb-3">{note.topic}</div>
              <h3 className="font-headline-md text-2xl">{note.title}</h3>
            </div>
            <ArrowRight className="shrink-0" />
          </Link>
        ))}
        <Link href="/blog" className="inline-flex items-center gap-2 font-bold text-[#b41d11] hover:underline mt-4">All notes <ArrowRight size={18} /></Link>
      </div>
    </section>
  );
}
