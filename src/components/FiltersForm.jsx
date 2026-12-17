import { useContext } from "react";
import { Controller } from "react-hook-form";
import { FiltersContext } from "../context/FiltersContext";
import { AGENCY_OPTIONS, STATUS_OPTIONS, LIMIT_OPTIONS } from "../filterOptions";

// форма фільтрів, всі поля контрольовані:
// value беремо зі стану форми, onChange його оновлює
// control і reset беремо з контексту, тому props не потрібні

// окремий компонент для select, щоб не повторювати код
function SelectField({ name, label, control, options }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <select id={name} value={field.value} onChange={field.onChange}>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        )}
      />
    </div>
  );
}

function FiltersForm() {
  const { control, reset, isDirty } = useContext(FiltersContext);

  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <div className="field field-grow">
        <label htmlFor="search">Пошук</label>
        <Controller
          name="search"
          control={control}
          render={({ field }) => (
            <input
              id="search"
              type="text"
              placeholder="Місія, ракета або агентство"
              value={field.value}
              onChange={field.onChange}
            />
          )}
        />
      </div>

      <SelectField
        name="agency"
        label="Агентство"
        control={control}
        options={AGENCY_OPTIONS}
      />
      <SelectField
        name="status"
        label="Статус"
        control={control}
        options={STATUS_OPTIONS}
      />
      <SelectField
        name="limit"
        label="Кількість"
        control={control}
        options={LIMIT_OPTIONS}
      />

      <button
        type="button"
        className="reset-btn"
        onClick={reset}
        disabled={!isDirty}
      >
        Скинути фільтри
      </button>
    </form>
  );
}

export default FiltersForm;
