import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Neuro from "./components/Neuro";
import Couple from "./components/Couple";
import Process from "./components/Process";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Publications from "./components/Publications";
import PostPage, { NotFound } from "./components/PostPage";
import { useLocation } from "./router";
import { applySeo, getSeo, resolveRoute } from "./seo";

function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Couple />
      <Neuro />
      <Process />
      <Gallery />
      <Contact />
    </>
  );
}

export default function App() {
  const { path, hash } = useLocation();

  // Rola para a âncora (#sobre...) ou volta ao topo ao trocar de página
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [path, hash]);

  const route = resolveRoute(path);
  let page = <Home />;

  if (route.kind === "list") page = <Publications />;
  else if (route.kind === "post") page = <PostPage slug={route.post.slug} />;
  else if (route.kind === "notfound") page = <NotFound />;

  useEffect(() => {
    applySeo(getSeo(path));
  }, [path]);

  return (
    <>
      <Header />
      <main>{page}</main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
