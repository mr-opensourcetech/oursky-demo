import { Link } from "wouter";
export default function NotFound() {
  return (
    <section className="wrap section">
      <div className="label mb-5">404</div>
      <h1>Page not found.</h1>
      <Link href="/" data-testid="link-return" className="btn mt-10">
        Back to home
      </Link>
    </section>
  );
}
