import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t px-6 py-6 text-center text-sm text-muted-foreground">
      {site.name} · Projeto de estudo
    </footer>
  );
}
