import { linkReserva } from "../data/casa.js";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <h1>Churrasco de verdade, direto da brasa</h1>
      <p>Cortes selecionados e o sabor do fogo de chão.</p>
      <a className="botao" href={linkReserva} target="_blank" rel="noreferrer">
        Reservar mesa
      </a>
    </section>
  );
}