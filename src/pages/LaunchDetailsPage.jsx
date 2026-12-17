import { Link, useParams } from "react-router";
import StatusBadge from "../components/StatusBadge";
import useFetch from "../hooks/useFetch";
import { API_HOST, launchEndpoint } from "../api";

// допоміжні функції, щоб у розмітці було менше умов
function formatDate(iso) {
  return iso ? new Date(iso).toLocaleString("uk-UA") : null;
}

function yesNo(value) {
  if (value === null || value === undefined) return null;
  return value ? "Так" : "Ні";
}

// один рядок "назва — значення", порожні значення показуємо як "—"
function Row({ label, value }) {
  const empty = value === null || value === undefined || value === "";
  return (
    <>
      <dt>{label}</dt>
      <dd>{empty ? "—" : value}</dd>
    </>
  );
}

// блок з заголовком
function Section({ title, children }) {
  return (
    <section className="widget details-section">
      <h2>{title}</h2>
      <dl className="details-list">{children}</dl>
    </section>
  );
}

function BackLink() {
  return (
    <Link to="/" className="back-link">
      ← Назад до списку
    </Link>
  );
}

// сторінка деталей: id беремо з адреси через useParams
function LaunchDetailsPage() {
  const { id } = useParams();
  const { data: launch, loading, error } = useFetch(
    `${API_HOST}${launchEndpoint(id)}`
  );

  if (loading) {
    return (
      <>
        <BackLink />
        <div className="state-box">
          <div className="spinner" />
          <p>Завантаження...</p>
        </div>
      </>
    );
  }

  if (error) {
    // API відповідає 404 (або 400 для id неправильного формату), якщо запуску нема
    const notFound = error === "HTTP 404" || error === "HTTP 400";
    return (
      <>
        <BackLink />
        <div className={`state-box ${notFound ? "" : "error"}`}>
          {notFound ? (
            <>
              <p className="big-text">404</p>
              <p>Запуск не знайдено.</p>
              <p className="state-hint">
                Запуску з id «{id}» немає в базі. Можливо, посилання застаріло.
              </p>
            </>
          ) : (
            <>
              <p>❌ Не вдалося завантажити деталі: {error}</p>
              <p className="state-hint">Спробуйте пізніше.</p>
            </>
          )}
        </div>
      </>
    );
  }

  // скорочення, щоб не писати довгі ланцюжки
  const agency = launch.launch_service_provider;
  const rocket = launch.rocket?.configuration;
  const mission = launch.mission;
  const pad = launch.pad;

  return (
    <>
      <BackLink />

      <section className="widget details-header">
        {launch.image && (
          <img className="details-image" src={launch.image} alt={launch.name} />
        )}
        <div>
          <h2 className="details-title">{launch.name}</h2>
          <p className="details-sub">
            <StatusBadge status={launch.status} />{" "}
            <span>{formatDate(launch.net) ?? "дата невідома"}</span>
          </p>
        </div>
      </section>

      <div className="details-grid">
        <Section title="Запуск">
          <Row label="Дата запуску" value={formatDate(launch.net)} />
          <Row
            label="Вікно запуску"
            value={
              launch.window_start && launch.window_end
                ? `${formatDate(launch.window_start)} — ${formatDate(launch.window_end)}`
                : null
            }
          />
          <Row
            label="Ймовірність"
            value={
              launch.probability === null || launch.probability === undefined
                ? null
                : `${launch.probability}%`
            }
          />
          <Row label="Про статус" value={launch.status?.description} />
          <Row label="Причина затримки" value={launch.holdreason} />
          <Row label="Причина невдачі" value={launch.failreason} />
          <Row label="Погода" value={launch.weather_concerns} />
        </Section>

        <Section title="Місія">
          <Row label="Назва" value={mission?.name} />
          <Row label="Тип" value={mission?.type} />
          <Row label="Орбіта" value={mission?.orbit?.name} />
          <Row label="Опис" value={mission?.description} />
        </Section>

        <Section title="Ракета">
          <Row label="Повна назва" value={rocket?.full_name} />
          <Row label="Родина" value={rocket?.family} />
          <Row label="Варіант" value={rocket?.variant} />
          <Row label="Перший політ" value={rocket?.maiden_flight} />
          <Row label="Висота, м" value={rocket?.length} />
          <Row label="Діаметр, м" value={rocket?.diameter} />
          <Row label="Вантаж на низьку орбіту, кг" value={rocket?.leo_capacity} />
          <Row label="Багаторазова" value={yesNo(rocket?.reusable)} />
        </Section>

        <Section title="Агентство">
          <Row label="Назва" value={agency?.name} />
          <Row label="Тип" value={agency?.type} />
          <Row label="Країна" value={agency?.country_code} />
          <Row label="Керівник" value={agency?.administrator} />
          <Row label="Рік заснування" value={agency?.founding_year} />
          <Row label="Запусків усього" value={agency?.total_launch_count} />
          <Row label="Успішних" value={agency?.successful_launches} />
          <Row label="Невдалих" value={agency?.failed_launches} />
        </Section>

        <Section title="Майданчик">
          <Row label="Назва" value={pad?.name} />
          <Row label="Локація" value={pad?.location?.name} />
          <Row label="Країна" value={pad?.location?.country_code} />
          <Row
            label="Координати"
            value={
              pad?.latitude && pad?.longitude
                ? `${pad.latitude}, ${pad.longitude}`
                : null
            }
          />
          <Row label="Запусків з майданчика" value={pad?.total_launch_count} />
          <Row
            label="Карта"
            value={
              pad?.map_url ? (
                <a href={pad.map_url} target="_blank" rel="noreferrer">
                  Відкрити на карті
                </a>
              ) : null
            }
          />
        </Section>
      </div>
    </>
  );
}

export default LaunchDetailsPage;
