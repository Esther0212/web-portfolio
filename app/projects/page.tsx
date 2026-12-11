import { cookies } from "next/headers";

import Drawer from "@/components/drawer";
import ProjectsScene from "@/components/scenes/projects-scene";

export const instant = false;

export default async function ProjectsPage() {
  const cookieStore = await cookies();
  const drawerOpen = cookieStore.get("portfolio-drawer-open")?.value === "true";

  return (
    <Drawer
      defaultOpen={drawerOpen}
      title="Esther Eblacas"
      footer={
        <>
          <span>© 2026 Esther Beuthel Eblacas</span>
          <span>Designed and built from scratch.</span>
        </>
      }
    >
      <section
        aria-labelledby="projects-heading"
        className="min-h-screen px-6 py-12 md:px-10 md:py-20"
      >
        <ProjectsScene full />
      </section>
    </Drawer>
  );
}
