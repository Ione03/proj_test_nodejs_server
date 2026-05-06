import { component$, Slot } from "@builder.io/qwik";
import { ThemeSwitcher } from "~/components/theme-switcher/theme-switcher";

export const DashboardTemplate = component$(() => {
  return (
    <div class="min-h-screen bg-t-bg-page transition-colors duration-200">
      {/* Full-width top bar */}
      <header class="bg-t-bg-header border-b border-t-border transition-colors duration-200">
        <div class="px-6 py-3 flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-8 h-8 rounded-lg bg-t-accent flex items-center justify-center">
              <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <h1 class="text-sm font-bold text-t-text-primary">Upload Dashboard</h1>
              <p class="text-xs text-t-text-muted">Manage your files</p>
            </div>
          </div>
          <div class="flex items-center gap-4">
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Stats row */}
      <div class="px-6 py-4 border-b border-t-border bg-t-bg-header transition-colors duration-200">
        <div class="grid grid-cols-3 gap-4">
          <div class="bg-t-bg-surface rounded-xl p-4 border border-t-border transition-colors duration-200">
            <p class="text-xs font-medium text-t-text-muted uppercase tracking-wider">Status</p>
            <p class="text-2xl font-bold text-t-accent mt-1">Active</p>
          </div>
          <div class="bg-t-bg-surface rounded-xl p-4 border border-t-border transition-colors duration-200">
            <p class="text-xs font-medium text-t-text-muted uppercase tracking-wider">Storage</p>
            <p class="text-2xl font-bold text-t-text-primary mt-1">10 MB</p>
          </div>
          <div class="bg-t-bg-surface rounded-xl p-4 border border-t-border transition-colors duration-200">
            <p class="text-xs font-medium text-t-text-muted uppercase tracking-wider">API</p>
            <p class="text-2xl font-bold text-t-success mt-1">Online</p>
          </div>
        </div>
      </div>

      {/* Two-column content */}
      <main class="p-6">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <div class="lg:col-span-3">
            <Slot name="upload" />
          </div>
          <div class="lg:col-span-2">
            <Slot name="files" />
          </div>
        </div>
      </main>

      <footer class="border-t border-t-border mt-4 transition-colors duration-200">
        <div class="px-6 py-3 flex items-center justify-between text-xs text-t-text-muted">
          <span>Upload Dashboard &copy; {new Date().getFullYear()}</span>
          <span>Qwik + Django REST API</span>
        </div>
      </footer>
    </div>
  );
});
