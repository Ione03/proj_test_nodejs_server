import { component$, Slot } from "@builder.io/qwik";
import { ThemeSwitcher } from "~/components/theme-switcher/theme-switcher";

export const MinimalTemplate = component$(() => {
  return (
    <div class="min-h-screen bg-t-bg-page flex flex-col items-center justify-center p-4 transition-colors duration-200">
      {/* Floating theme switcher */}
      <div class="fixed top-4 right-4 z-40">
        <ThemeSwitcher />
      </div>

      {/* Floating card */}
      <div class="w-full max-w-lg">
        <div class="text-center mb-8">
          <div class="w-14 h-14 mx-auto rounded-2xl bg-t-accent flex items-center justify-center mb-4 shadow-lg">
            <svg class="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h1 class="text-2xl font-bold text-t-text-primary">Upload</h1>
          <p class="text-sm text-t-text-muted mt-1">Drop your files here</p>
        </div>

        <div class="bg-t-bg-surface rounded-2xl shadow-xl border border-t-border p-6 space-y-6 transition-colors duration-200">
          <Slot />
        </div>

        <p class="text-center text-xs text-t-text-muted mt-6">
          Powered by Qwik + Django &middot; &copy; {new Date().getFullYear()}
        </p>
      </div>
    </div>
  );
});
