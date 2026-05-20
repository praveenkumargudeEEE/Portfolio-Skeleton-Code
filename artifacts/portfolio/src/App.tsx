import { Switch, Route, Router as WouterRouter } from "wouter";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Projects from "@/pages/Projects";
import Contact from "@/pages/Contact";

function NotFound() {
  return (
    <section style={{ padding: "4rem 0", textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: 800, marginBottom: "1rem" }}>404 — Page Not Found</h1>
      <p style={{ color: "#4b5563", marginBottom: "1.5rem" }}>The page you're looking for doesn't exist.</p>
      <a href="/" style={{ color: "#1a56db", fontWeight: 600 }}>← Back to Home</a>
    </section>
  );
}

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects" component={Projects} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
