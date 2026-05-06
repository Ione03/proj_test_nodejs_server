import {
  createContextId,
  useContextProvider,
  useContext,
  useSignal,
  useVisibleTask$,
  $,
  component$,
  Slot,
} from "@builder.io/qwik";
import type { Signal } from "@builder.io/qwik";
import { DEFAULT_THEME } from "./themes";

export interface ThemeStore {
  current: Signal<string>;
  ready: Signal<boolean>;
  setTheme: (id: string) => void;
}

export const ThemeContext = createContextId<ThemeStore>("theme-context");

export const ThemeProvider = component$(() => {
  const current = useSignal(DEFAULT_THEME);
  const ready = useSignal(false);

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      current.value = saved;
      document.documentElement.setAttribute("data-theme", saved);
    }
    ready.value = true;
  }, { strategy: "document-ready" });

  const setTheme = $((id: string) => {
    current.value = id;
    document.documentElement.setAttribute("data-theme", id);
    localStorage.setItem("theme", id);
  });

  useContextProvider(ThemeContext, { current, ready, setTheme });

  return <Slot />;
});

export const useTheme = () => useContext(ThemeContext);
