import { component$, Slot } from "@builder.io/qwik";
import type { RequestHandler } from "@builder.io/qwik-city";

export const onGet: RequestHandler = async ({ cacheControl }) => {
  cacheControl({
    staleWhileRevalidate: 60 * 60 * 24 * 7,
    maxAge: 5,
  });
};

export default component$(() => {
  return (
    <div class="min-h-screen bg-gray-50">
      <header class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-4xl mx-auto px-4 py-4">
          <h1 class="text-xl font-bold text-indigo-600">
            Test Upload App
          </h1>
          <p class="text-sm text-gray-500 mt-1">
            Qwik + Tailwind &middot; Django REST API
          </p>
        </div>
      </header>

      <main class="max-w-4xl mx-auto px-4 py-8">
        <Slot />
      </main>

      <footer class="border-t border-gray-200 mt-12">
        <div class="max-w-4xl mx-auto px-4 py-4 text-center text-sm text-gray-400">
          Test Upload Project &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
});
