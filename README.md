# Space Launch Dashboard — Лабораторна робота №2

**Курс:** Компонентно-орієнтоване програмування (КОП)  
**Варіант:** 5 — Космічні запуски (lldev.thespacedevs.com)  
**Мета:** Завантажити реальні дані з API, обробити стани loading/error/empty, відсортувати таблицю

## Запуск

```bash
npm install
npm run dev
```

## Структура компонентів

```
src/
├── hooks/
│   └── useLaunches.js        # Кастомний хук — fetch + useState + useEffect
├── components/
│   ├── KPICard.jsx            # Presentational: картка з числом
│   ├── LaunchesContainer.jsx  # Container: логіка сортування, стани
│   └── LaunchesTable.jsx      # Presentational: таблиця
└── App.jsx                    # Збирає KPI + LaunchesContainer
```

## КОП-практики

| Практика | Де реалізована |
|---|---|
| `useEffect` для side-effects | `useLaunches.js` |
| Кастомний хук | `useLaunches.js` |
| Container / Presentational | `LaunchesContainer` + `LaunchesTable` |
| Стани loading / error / empty | `LaunchesContainer.jsx` |
| Derived state (сортування) | `[...launches].sort(...)` без мутації |
| `key` у списку | `launch.id` у таблиці |
| KPI з реальних даних | `App.jsx` через `useLaunches` |
| Іммутабельність | spread `[...launches]` перед sort |
