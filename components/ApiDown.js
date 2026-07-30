// Friendly message shown when the Django backend can't be reached.
export default function ApiDown() {
  return (
    <div className="api-down">
      <h2>Our design list is offline right now</h2>
      <p>
        Can&apos;t reach the store server. Message us on WhatsApp and we&apos;ll
        sort your order out directly. (If you run this site: check the backend
        is running and the API URL in
        <code> config/site.js</code> is correct.)
      </p>
    </div>
  );
}
