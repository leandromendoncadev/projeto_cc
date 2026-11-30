import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-grape-deep px-6 py-6 text-center text-sm text-white">
      {site.name} · Projeto de estudo
    </footer>
  );
}
