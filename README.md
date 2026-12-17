# Space Launch Dashboard - Лабораторна робота №4

**Курс:** Компонентно-орієнтоване програмування (КОП)
**Варіант:** 5 - Космічні запуски (lldev.thespacedevs.com)
**Мета:** багатосторінковий інтерфейс (React Router v7), дрілдаун, Context замість prop drilling.

## Запуск

```bash
npm install
npm run dev
```

## Маршрути

| Адреса | Сторінка |
|---|---|
| `/` | `HomePage`: фільтри, KPI, таблиця запусків |
| `/launch/:id` | `LaunchDetailsPage`: розширена інформація про запуск |
| будь-яка інша | `NotFoundPage` |

`id` береться з адреси через `useParams`. Якщо запуску з таким id немає (API відповідає 404), показується повідомлення «Запуск не знайдено».

## Як це з'єднано

```
main.jsx:  BrowserRouter
  App.jsx: ThemeProvider
             FiltersProvider
               Routes -> Layout (шапка + перемикач теми + Outlet)
                           ├─ "/"            HomePage
                           ├─ "/launch/:id"  LaunchDetailsPage
                           └─ "*"            NotFoundPage
```

- **ThemeContext** - тема (світла/темна) і `toggleTheme`. Читається через `useContext` у `ThemeToggle`. CSS змінює кольори за атрибутом `data-theme`.
- **FiltersContext** - форма фільтрів (`react-hook-form`) живе тут, тому `FiltersForm`, `HomePage` і `LaunchesContainer` беруть `control`, `filters`, `reset` без props. Фільтри не губляться, коли перейти на деталі й повернутись.

## Структура

| Файл | Роль |
|---|---|
| `context/ThemeContext.jsx` | Провайдер і контекст теми |
| `context/FiltersContext.jsx` | Провайдер і контекст фільтрів |
| `pages/HomePage.jsx` | useDebounce + useFetch + KPI + таблиця |
| `pages/LaunchDetailsPage.jsx` | useParams + useFetch, розширена інформація, «Назад» |
| `pages/NotFoundPage.jsx` | Невідома адреса |
| `components/Layout.jsx` | Спільна шапка й `Outlet` |
| `components/LaunchesContainer.jsx` | Сортування, loading/error/empty, перехід на деталі |
| `components/LaunchesTable.jsx` | Presentational: таблиця |
| `hooks/useDebounce.js`, `hooks/useFetch.js` | Загальні хуки (з lab3) |
| `api.js` | Адреса API: хост + endpoint |

## КОП-практики

| Практика | Де |
|---|---|
| Маршрут як компонент | `<Route element={...} />` у `App.jsx` |
| URL як стан | `/launch/:id` + `useParams` |
| Усунення prop drilling | `ThemeContext`, `FiltersContext` + `useContext` |
| Provider pattern, композиція через children | `ThemeProvider`, `FiltersProvider` |
| Декомпозиція на сторінки | `pages/` |
| Reuse логіки | `useFetch` і для списку, і для деталей |
