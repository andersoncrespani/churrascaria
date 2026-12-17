import Header from "./components/Header.jsx";
import Cardapio from "./components/Menu.jsx";
import Hero from "./components/Hero.jsx";
import Local from "./components/Local.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Cardapio />
        <Local />
      </main>
      <Footer />
    </>
  );
}