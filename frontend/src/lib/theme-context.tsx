import {
  createContextId,
  useContextProvider,
  useContext,
  useSignal,
  useVisibleTask$,
  $,
  component$,
  Slot,
  type Signal,
} from "@builder.io/qwik";
import { DEFAULT_THEME } from "./themes";

export interface ThemeStore {
  current: Signal<string>;
  setTheme: (id: string) => void;
}

export const ThemeContext = createContextId<ThemeStore>("theme-context");

export const ThemeProvider = component$(() => {
  const current = useSignal(DEFAULT_THEME);

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    const saved = localStorage.getItem("theme");
    if (saved) {
      current.value = saved;
      document.documentElement.setAttribute("data-theme", saved);
    }
  });

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(({ track }) => {
    track(() => current.value);
    document.documentElement.setAttribute("data-theme", current.value);
    localStorage.setItem("theme", current.value);
  });

  const setTheme = $((id: string) => {
    current.value = id;
  });

  useContextProvider(ThemeContext, { current, setTheme });

  return <Slot />;
});

export const useTheme = () => useContext(ThemeContext);
