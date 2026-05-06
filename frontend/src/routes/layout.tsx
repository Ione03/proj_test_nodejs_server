import { component$, Slot } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";
import { useTheme } from "~/lib/theme-context";
import { themes } from "~/lib/themes";
import { ClassicTemplate } from "~/components/templates/classic-template";
import { SidebarTemplate } from "~/components/templates/sidebar-template";
import { DashboardTemplate } from "~/components/templates/dashboard-template";
import { MinimalTemplate } from "~/components/templates/minimal-template";

export const onGet: RequestHandler = async ({ cacheControl }) => {
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  const { current, ready } = useTheme();
  const activeTheme = themes.find((t) => t.id === current.value);
  const layout = activeTheme?.layout || "classic";

  if (!ready.value) {
    return <div class="min-h-screen bg-t-bg-page" />;
  }

  return (
    <>
      {layout === "classic" && (
        <ClassicTemplate>
          <Slot />
        </ClassicTemplate>
      )}
      {layout === "sidebar" && (
        <SidebarTemplate>
          <Slot />
        </SidebarTemplate>
      )}
      {layout === "dashboard" && (
        <DashboardTemplate>
          <Slot q:slot="upload" />
          <Slot q:slot="files" />
        </DashboardTemplate>
      )}
      {layout === "minimal" && (
        <MinimalTemplate>
          <Slot />
        </MinimalTemplate>
      )}
    </>
  );
});
