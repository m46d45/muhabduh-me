import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/layout/site-shell";
import { Riset20272029 } from "@/components/portfolio/riset-2027-2029";
import { ROADMAP_IMAGE_URL } from "@/data/riset-2027-2029";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/riset-2027-2029")({
  component: Riset20272029Route,
  head: () =>
    pageHead({
      title: "Rencana Topik Penelitian 2027–2029 — Muhamad Abduh",
      description:
        "Undangan bagi mahasiswa S1, S2, dan S3 dari ITB dan perguruan tinggi lain untuk bergabung dalam penelitian produksi konstruksi 2027–2029.",
      path: "/riset-2027-2029",
      locale: "id_ID",
      image: ROADMAP_IMAGE_URL,
    }),
});

function Riset20272029Route() {
  return (
    <SiteShell>
      <Riset20272029 />
    </SiteShell>
  );
}
