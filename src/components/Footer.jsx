import { casa, linkReserva } from "../data/casa.js";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <a className="botao" href={linkReserva} target="_blank" rel="noreferrer">
        Reservar pelo WhatsApp
      </a>
      <small>{casa.nome}</small>
    </footer>
  );
}