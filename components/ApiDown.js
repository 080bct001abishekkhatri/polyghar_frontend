// Shown when the backend can't be reached.
// Customers see a friendly note; the technical hint goes to the browser
// console (press F12) so buyers never read developer instructions.
export default function ApiDown() {
  return (
    <div className="api-down">
      <h2>Our design list isn&apos;t loading</h2>
      <p>
        Sorry — we can&apos;t show the designs right now. Message us on
        WhatsApp and we&apos;ll sort your order out directly.
      </p>
      <script
        dangerouslySetInnerHTML={{
          __html:
            'console.warn("Backend unreachable. Start it with: python manage.py ' +
            'runserver — or check apiUrl in config/site.js (NEXT_PUBLIC_API_URL on Vercel).")',
        }}
      />
    </div>
  );
}
