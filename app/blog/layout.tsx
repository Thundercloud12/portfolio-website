import { Caveat } from "next/font/google";
import "./notebook.css";

const handwriting = Caveat({ subsets: ["latin"], weight: "700", variable: "--hand" });

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${handwriting.variable} pt-16 pb-24 px-margin-edge`}>{children}</div>;
}
