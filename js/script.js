// Dados prontos — não precisa mudar.
const cursos = [
  { nome: "HTML", area: "Estrutura" },
  { nome: "CSS", area: "Estilo" },
  { nome: "JavaScript", area: "Comportamento" },
];

const lista = document.querySelector("#lista");
const busca = document.querySelector("#busca");

function render(filtro = "") {
  const termo = filtro.trim().toLowerCase();

  const filtrados = cursos.filter((curso) =>
    curso.nome.toLowerCase().includes(termo)
  );

  if (filtrados.length === 0) {
    lista.innerHTML = "<li>Nada encontrado</li>";
    return;
  }

  lista.innerHTML = filtrados
    .map((curso) => `<li>${curso.nome}</li>`)
    .join("");
}

busca.addEventListener("input", () => render(busca.value));

render();
