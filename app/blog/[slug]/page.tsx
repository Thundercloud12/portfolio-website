import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { notes } from "@/lib/notes";
import { SITE_URL } from "@/lib/site";

type Props = PageProps<"/blog/[slug]">;

export function generateStaticParams() {
  return notes.map(({ slug }) => ({ slug }));
}

async function getNote({ params }: Props) {
  const { slug } = await params;
  return notes.find((note) => note.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const { title, description, slug } = await getNote(props);
  const url = `/blog/${slug}`;
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: { title, description, type: "article", url: SITE_URL + url },
    twitter: { title, description, card: "summary_large_image" },
  };
}

export default async function Article(props: Props) {
  const note = await getNote(props);
  const { Content } = note;
  const index = notes.indexOf(note);
  const next = notes[index + 1];
  return (
    <div className="max-w-3xl mx-auto">
      <Link href="/blog" className="inline-flex items-center gap-2 mt-9 mb-6 hover:text-[#b41d11]"><ArrowLeft size={17} /> Field Notes</Link>
      <article className="paper notebook">
        <div className="font-label-sm uppercase border-b border-current pb-4 flex justify-between gap-3">
          <span>{note.topic}</span>
          <span>Note {String(notes.length - index).padStart(2, "0")}</span>
        </div>
        <h1><mark>{note.title}</mark></h1>
        <Content />
      </article>
      <nav className="mt-9 flex flex-wrap justify-between gap-5 font-semibold">
        <Link className="hover:text-[#b41d11] flex gap-2 items-center" href="/blog"><ArrowLeft size={18} /> All notes</Link>
        {next && <Link className="hover:text-[#b41d11] flex gap-2 items-center" href={`/blog/${next.slug}`}>{next.title} <ArrowRight size={18} /></Link>}
      </nav>
    </div>
  );
}
