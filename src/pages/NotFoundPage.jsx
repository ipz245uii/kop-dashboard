import { Link } from "react-router";

// показується, коли адреса не підходить під жоден маршрут
function NotFoundPage() {
  return (
    <section className="widget">
      <div className="state-box">
        <p className="big-text">404</p>
        <p>Такої сторінки немає.</p>
        <p className="state-hint">Перевірте адресу або поверніться на головну.</p>
        <Link to="/" className="back-link">
          ← На головну
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
