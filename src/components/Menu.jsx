import { cardapio } from "../data/casa.js";
import "../styles/Cardapio.css";

export default function Menu() {
  return (
    <section id="cardapio">
      <h2>Cardápio</h2>
      <ul className="cardapio">
        {cardapio.map((item) => (
          <li key={item.id}>
            <div>
              <h3>{item.nome}</h3>
              <p>{item.descricao}</p>
            </div>
            <strong>
              {item.preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
            </strong>
          </li>
        ))}
      </ul>
    </section>
  );
}