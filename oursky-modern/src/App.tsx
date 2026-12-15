import { useLayoutEffect } from "react";
import { Route, Switch, useLocation, Router as WouterRouter } from "wouter";
import { ErrorBoundary } from "@/components/error-boundary";
import { Header, Footer } from "./studio";
import Home from "./pages/home";
import Works from "./pages/works";
import Services from "./pages/services";
import About from "./pages/about";
import Contact from "./pages/contact";
import NotFound from "./pages/not-found";
function Router() {
  const [location] = useLocation();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("waiting");
          observer.unobserve(entry.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((node) => {
      if (node.getBoundingClientRect().top > window.innerHeight) {
        node.classList.add("waiting");
        observer.observe(node);
      }
    });
    return () => observer.disconnect();
  }, [location]);
  return (
    <>
      <Header />
      <ErrorBoundary resetKey={location}>
        <main key={location} className="min-h-[65dvh]">
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/works" component={Works} />
            <Route path="/services" component={Services} />
            <Route path="/about" component={About} />
            <Route path="/contact" component={Contact} />
            <Route component={NotFound} />
          </Switch>
        </main>
      </ErrorBoundary>
      <Footer />
    </>
  );
}
function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
export default App;
