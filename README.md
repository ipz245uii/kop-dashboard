# Space Launch Dashboard — Лабораторна робота №3

**Курс:** Компонентно-орієнтоване програмування (КОП)
**Варіант:** 5 — Космічні запуски (lldev.thespacedevs.com)
**Мета:** контрольовані форми (react-hook-form) та власні хуки `useDebounce` і `useFetch`.

## Запуск

```bash
npm install
npm run dev
```

## Як це працює

```
FiltersForm (react-hook-form, 4 контрольовані поля)
      │ watch()
      ▼
useDebounce(search, 400 мс) ──┐
фільтри agency/status/limit ──┴─► useFetch(url, params) ─► { data, loading, error }
                                          │
                       ┌──────────────────┴──────────────────┐
                       ▼                                     ▼
                KPI-картки (App)              LaunchesContainer → LaunchesTable
```

## Структура

| Файл | Роль |
|---|---|
| `hooks/useDebounce.js` | Загальний хук затримки значення |
| `hooks/useFetch.js` | Загальний хук запиту: `{ data, loading, error }`, `AbortController` |
| `components/FiltersForm.jsx` | Форма фільтрів (`Controller`: value + onChange) |
| `components/LaunchesContainer.jsx` | Стани loading / error / empty + сортування (derived state) |
| `components/LaunchesTable.jsx` | Presentational: лише таблиця |
| `components/KPICard.jsx` | Presentational: KPI-картка |
| `api.js` | Адреса API розбита на рівні: хост + endpoint (параметри формує форма) |
| `filterOptions.js` | Початкові значення форми й варіанти для select |
| `App.jsx` | З'єднує форму, хуки, KPI та таблицю |

## Фільтри

- **Пошук** — параметр `search` (місія, ракета, агентство), з debounce 400 мс
- **Агентство** — `lsp__name`
- **Статус** — `status__ids`
- **Кількість** — `limit` (10 / 20 / 50)
- **Скинути фільтри** — `reset()` повертає форму до `DEFAULT_FILTERS`

## КОП-практики

| Практика | Де |
|---|---|
| Controlled components, single source of truth | `FiltersForm` + `useForm` |
| Компонент-контракт (value + onChange) | `Controller` → `value`, `onChange` |
| Reuse логіки через custom hooks | `useDebounce`, `useFetch` |
| Композиція хуків | `App`: `useForm` → `useDebounce` → `useFetch` |
| Відділення логіки від представлення | Container / Presentational |
| Derived state без мутацій | `[...launches].sort(...)` у `LaunchesContainer` |
| Скасування запитів | `AbortController` у `useFetch` |
