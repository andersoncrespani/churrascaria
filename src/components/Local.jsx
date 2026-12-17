import { casa } from "../data/casa.js";
import "../styles/Local.css";

export default function Local() {
  const mapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(casa.endereco)}`;

  return (
    <section id="local" className="local">
      <h2>Onde estamos</h2>
      <p>{casa.endereco}</p>
      {casa.horarios.map((h) => (
        <p key={h}>{h}</p>
      ))}
      <a className="botao" href={mapa} target="_blank" rel="noreferrer">
        Ver no mapa
      </a>
    </section>
  );
}