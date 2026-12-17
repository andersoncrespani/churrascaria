import { casa } from "../data/casa.js";
import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <strong>{casa.nome}</strong>
      <nav>
        <a href="#cardapio">Cardápio</a>
        <a href="#local">Onde estamos</a>
      </nav>
    </header>
  );
}