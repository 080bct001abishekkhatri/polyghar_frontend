// Friendly message shown when the Django backend can't be reached.
export default function ApiDown() {
  return (
    <div className="api-down">
      <h2>The catalog is taking a nap</h2>
      <p>
        Can&apos;t reach the store server right now. If you run this site,
        make sure the backend is running and the API URL in
        <code> config/site.js</code> is correct.
      </p>
    </div>
  );
}
