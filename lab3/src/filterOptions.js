// початкові значення форми, до них повертає кнопка "Скинути фільтри"
export const DEFAULT_FILTERS = {
  search: "",
  agency: "",
  status: "",
  limit: "20",
};

// це не дані запусків, а варіанти для select
// value йде в запит до API, label бачить користувач
export const AGENCY_OPTIONS = [
  { value: "", label: "Усі агентства" },
  { value: "SpaceX", label: "SpaceX" },
  { value: "National Aeronautics and Space Administration", label: "NASA" },
  { value: "United Launch Alliance", label: "United Launch Alliance" },
  { value: "Arianespace", label: "Arianespace" },
  { value: "Rocket Lab Ltd", label: "Rocket Lab" },
  { value: "Russian Federal Space Agency (ROSCOSMOS)", label: "Roscosmos" },
  { value: "Indian Space Research Organization", label: "ISRO" },
  {
    value: "China Aerospace Science and Technology Corporation",
    label: "CASC (Китай)",
  },
];

// value — це id статусу в API (параметр status__ids)
export const STATUS_OPTIONS = [
  { value: "", label: "Усі статуси" },
  { value: "3", label: "Успішно" },
  { value: "4", label: "Невдача" },
  { value: "7", label: "Часткова невдача" },
];

export const LIMIT_OPTIONS = [
  { value: "10", label: "10" },
  { value: "20", label: "20" },
  { value: "50", label: "50" },
];
