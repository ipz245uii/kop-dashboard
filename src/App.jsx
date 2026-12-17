import KPICard from "./components/KPICard";
import Counter from "./components/Counter";
import Toggle from "./components/Toggle";
import FilteredList from "./components/FilteredList";

const KPI_DATA = [
  { id: 1, title: "Наступний запуск",    value: "3д 14г", change: -5.2 },
  { id: 2, title: "Запусків цього року", value: "212",    change: 18.4 },
  { id: 3, title: "Успішних місій",      value: "94.3%",  change: 2.1  },
];

function App() {
  return (
    <div className="app">
      <h1>Space Launch Dashboard</h1>

      <section>
        <h2>KPI</h2>
        <div className="kpi-grid">
          {KPI_DATA.map((kpi) => (
            <KPICard
              key={kpi.id}
              title={kpi.title}
              value={kpi.value}
              change={kpi.change}
            />
          ))}
        </div>
      </section>

      <section>
        <h2>Інструменти</h2>
        <div className="widgets-grid">
          <Counter label="Відстежуваних місій" initialValue={5} />
          <Toggle />
        </div>
      </section>

      <section>
        <h2>Список місій</h2>
        <FilteredList />
      </section>
    </div>
  );
}

export default App;
