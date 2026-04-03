export default function NotFound() {
  console.log("[not-found] component evaluated");
  console.log("[not-found] rendering");

  return (
    <main>
      <h2>404 - Page Not Found</h2>
      <p>Could not find the page you were looking for.</p>
    </main>
  );
}
