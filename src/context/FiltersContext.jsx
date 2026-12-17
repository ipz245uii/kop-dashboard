import { createContext } from "react";
import { useForm } from "react-hook-form";
import { DEFAULT_FILTERS } from "../filterOptions";

// контекст фільтрів: форма живе тут, а не в сторінці,
// тому фільтри не губляться, коли переходимо на сторінку деталей і назад
export const FiltersContext = createContext(null);

export function FiltersProvider({ children }) {
  const { control, watch, reset, formState } = useForm({
    defaultValues: DEFAULT_FILTERS,
  });

  const value = {
    control, // для полів форми
    filters: watch(), // поточні значення всіх полів
    isDirty: formState.isDirty, // чи змінював користувач щось
    reset: () => reset(), // повернути початкові значення
  };

  return (
    <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
  );
}
