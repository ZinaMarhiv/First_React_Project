import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="app-shell">
      <main className="page">
        <section className="panel  status-page">
          <h1>404</h1>

          <h2>Page Not Found</h2>

          <p>
            Sorry, the page you're looking for doesn't exist or may have
            been moved.
          </p>

          <Link
            to="/"
            className="secondary-button"
          >
            ← Back to Products
          </Link>
        </section>
      </main>
    </div>
  );
}

export default NotFoundPage;