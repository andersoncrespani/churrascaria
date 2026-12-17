export const casa = {
  nome: "Brasa Gaúcha",
  whatsapp: "5551999999999", // 55 + DDD + número
  endereco: "Rua Exemplo, 123 - Centro",
  horarios: ["Terça a sábado: 11h30 às 23h", "Domingo: 11h30 às 15h"],
};

export const cardapio = [
  { id: 1, nome: "Rodízio completo", preco: 89.9, descricao: "Cortes nobres e buffet de saladas.", imagem: "/pratos/rodizio.jpg" },
  { id: 2, nome: "Rodízio infantil", preco: 44.9, descricao: "Para crianças de 6 a 10 anos.", imagem: "/pratos/infantil.jpg" },
  { id: 3, nome: "Picanha na tábua", preco: 129.9, descricao: "Serve duas pessoas, com acompanhamentos.", imagem: "/pratos/picanha.jpg" },
  { id: 4, nome: "Costela 12 horas", preco: 74.9, descricao: "Assada lentamente no fogo de chão.", imagem: "/pratos/costela.jpg" },
];

export const linkReserva = `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(
  "Olá! Quero fazer uma reserva."
)}`;