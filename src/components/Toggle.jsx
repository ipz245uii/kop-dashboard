import { useState } from "react";

function Toggle() {
  const [isKm, setIsKm] = useState(true);

  const speedKm = 7.9;
  const speedMi = (speedKm * 0.621371).toFixed(2);

  return (
    <div className="widget">
      <h3>Перша космічна швидкість</h3>
      <p className="counter-value">
        {isKm ? speedKm : speedMi} {isKm ? "км/с" : "mi/s"}
      </p>
      <button onClick={() => setIsKm((prev) => !prev)}>
        Переключити на {isKm ? "миль/с" : "км/с"}
      </button>
    </div>
  );
}

export default Toggle;
