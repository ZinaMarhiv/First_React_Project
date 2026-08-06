function ErrorState({
  title = "Unable to load data",
  message,
  onRetry,
}) {
  return (
    <div className="app-shell">
      <main className="page">
        <section className="panel status-page" role="alert">
          <h1>⚠️</h1>

          <h2>{title}</h2>

          <p>{message}</p>

          <button
            type="button"
            className="secondary-button"
            onClick={onRetry}
          >
            Try Again
          </button>
        </section>
      </main>
    </div>
  );
}

export default ErrorState;