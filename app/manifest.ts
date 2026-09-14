import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Keerthan Poojary — Backend & Distributed Systems Engineer",
    short_name: "Keerthan Poojary",
    description:
      "Portfolio of Keerthan Poojary, a Backend & Distributed Systems Engineer specializing in Go, distributed systems, and cloud-scale backend infrastructure.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f5",
    theme_color: "#b41d11",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
