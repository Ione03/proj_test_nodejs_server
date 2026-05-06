import { component$, useSignal } from "@builder.io/qwik";
import { useTheme } from "~/lib/theme-context";
import { themes } from "~/lib/themes";

export const ThemeSwitcher = component$(() => {
  const { current, setTheme } = useTheme();
  const open = useSignal(false);

  return (
    <div class="relative">
      <button
        onClick$={() => {
          open.value = !open.value;
        }}
        class="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg border theme-switcher-btn transition-colors"
      >
        <span>{themes.find((t) => t.id === current.value)?.icon}</span>
        <span class="hidden sm:inline">
          {themes.find((t) => t.id === current.value)?.name}
        </span>
        <svg
          class={["w-4 h-4 transition-transform", open.value && "rotate-180"]}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open.value && (
        <div class="absolute right-0 mt-2 w-64 rounded-lg shadow-lg border theme-dropdown z-50">
          {themes.map((theme) => (
            <button
              key={theme.id}
              onClick$={() => {
                setTheme(theme.id);
                open.value = false;
              }}
              class={[
                "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors first:rounded-t-lg last:rounded-b-lg theme-dropdown-item",
                current.value === theme.id && "theme-dropdown-active",
              ]}
            >
              <span class="text-lg">{theme.icon}</span>
              <div class="flex-1 text-left">
                <span class="font-medium block">{theme.name}</span>
                <span class="text-xs opacity-60 block">{theme.description}</span>
              </div>
              {current.value === theme.id && (
                <svg
                  class="w-4 h-4 ml-auto"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});
