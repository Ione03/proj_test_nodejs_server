import { component$, Slot } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";
import { ThemeSwitcher } from "~/components/theme-switcher/theme-switcher";

export const onGet: RequestHandler = async ({ cacheControl }) => {
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  return (
    <div class="min-h-screen bg-t-bg-page transition-colors duration-200">
      <header class="bg-t-bg-header shadow-sm border-b border-t-border transition-colors duration-200">
        <div class="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 class="text-xl font-bold text-t-accent">
              Test Upload App
            </h1>
            <p class="text-sm text-t-text-secondary mt-1">
              Qwik + Tailwind &middot; Django REST API
            </p>
          </div>
          <ThemeSwitcher />
        </div>
      </header>

      <main class="max-w-4xl mx-auto px-4 py-8">
        <Slot />
      </main>

      <footer class="border-t border-t-border mt-12 transition-colors duration-200">
        <div class="max-w-4xl mx-auto px-4 py-4 text-center text-sm text-t-text-muted">
          Test Upload Project &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
});
