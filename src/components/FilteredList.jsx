import { useState } from "react";

const MISSIONS = [
  { id: 1, name: "Starlink Group 6-67", agency: "SpaceX",    status: "Успішно" },
  { id: 2, name: "Crew-10",             agency: "SpaceX",    status: "Успішно" },
  { id: 3, name: "Ariane 6 — CSO-3",   agency: "ESA",       status: "Успішно" },
  { id: 4, name: "Vega-C — BIOMASS",   agency: "ESA",       status: "Заплановано" },
  { id: 5, name: "SLS Artemis III",    agency: "NASA",      status: "Заплановано" },
  { id: 6, name: "PACE-2",             agency: "NASA",      status: "Успішно" },
  { id: 7, name: "Soyuz MS-28",        agency: "Roscosmos", status: "Успішно" },
  { id: 8, name: "Progress MS-30",     agency: "Roscosmos", status: "Заплановано" },
];

const AGENCIES = ["Всі", "SpaceX", "ESA", "NASA", "Roscosmos"];

function FilteredList() {
  const [agency, setAgency] = useState("Всі");

  const filtered =
    agency === "Всі" ? MISSIONS : MISSIONS.filter((m) => m.agency === agency);

  return (
    <div className="widget">
      <h3>Місії</h3>

      <select value={agency} onChange={(e) => setAgency(e.target.value)}>
        {AGENCIES.map((a) => (
          <option key={a} value={a}>{a}</option>
        ))}
      </select>

      <table className="mission-table">
        <thead>
          <tr>
            <th>Місія</th>
            <th>Агенція</th>
            <th>Статус</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((m) => (
            <tr key={m.id}>
              <td>{m.name}</td>
              <td>{m.agency}</td>
              <td>{m.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p>Показано: {filtered.length} з {MISSIONS.length}</p>
    </div>
  );
}

export default FilteredList;
