import { component$, Slot } from "@builder.io/qwik";
import { ThemeSwitcher } from "~/components/theme-switcher/theme-switcher";

export const SidebarTemplate = component$(() => {
  return (
    <div class="min-h-screen flex bg-t-bg-page transition-colors duration-200">
      {/* Sidebar */}
      <aside class="w-64 bg-t-bg-header border-r border-t-border flex flex-col transition-colors duration-200 shrink-0">
        <div class="p-5 border-b border-t-border">
          <h1 class="text-lg font-bold text-t-accent">Upload App</h1>
          <p class="text-xs text-t-text-muted mt-1">Dark Sidebar</p>
        </div>

        <nav class="flex-1 p-4 space-y-1">
          <a
            href="/"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-t-accent-light text-t-accent-text text-sm font-medium transition-colors duration-200"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            File Upload
          </a>
          <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-t-text-muted text-sm cursor-default">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            All Files
          </div>
          <div class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-t-text-muted text-sm cursor-default">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Settings
          </div>
        </nav>

        <div class="p-4 border-t border-t-border">
          <p class="text-xs text-t-text-muted text-center">
            &copy; {new Date().getFullYear()} Upload App
          </p>
        </div>
      </aside>

      {/* Main content */}
      <div class="flex-1 flex flex-col min-w-0">
        <header class="bg-t-bg-header border-b border-t-border px-6 py-3 flex items-center justify-between transition-colors duration-200">
          <h2 class="text-sm font-semibold text-t-text-primary">File Upload</h2>
          <ThemeSwitcher />
        </header>

        <main class="flex-1 p-6 overflow-auto">
          <Slot />
        </main>
      </div>
    </div>
  );
});
