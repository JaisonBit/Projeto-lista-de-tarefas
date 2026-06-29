const CHAVE_STORAGE = "lista-tarefas";

const formulario = document.getElementById("task-form");
const inputTarefa = document.getElementById("task-input");
const listaTarefas = document.getElementById("task-list");
const mensagemVazia = document.getElementById("empty-message");
const contador = document.getElementById("task-counter");

let tarefas = carregarTarefas();

renderizar();

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const texto = inputTarefa.value.trim();
  if (texto === "") return;

  tarefas.push({
    id: Date.now(),
    texto: texto,
    concluida: false,
  });

  inputTarefa.value = "";
  salvarERenderizar();
});

listaTarefas.addEventListener("click", function (evento) {
  const item = evento.target.closest(".task-item");
  if (!item) return;

  const id = Number(item.dataset.id);

  if (evento.target.matches('input[type="checkbox"]')) {
    const tarefa = tarefas.find(function (t) {
      return t.id === id;
    });
    tarefa.concluida = evento.target.checked;
    salvarERenderizar();
  }

  if (evento.target.matches(".delete-btn")) {
    tarefas = tarefas.filter(function (t) {
      return t.id !== id;
    });
    salvarERenderizar();
  }
});

function renderizar() {
  listaTarefas.innerHTML = "";

  mensagemVazia.style.display = tarefas.length === 0 ? "block" : "none";

  tarefas.forEach(function (tarefa) {
    const item = document.createElement("li");
    item.className = "task-item" + (tarefa.concluida ? " done" : "");
    item.dataset.id = tarefa.id;

    item.innerHTML =
      '<input type="checkbox" ' +
      (tarefa.concluida ? "checked" : "") +
      " />" +
      '<span class="task-text"></span>' +
      '<button class="delete-btn" title="Remover tarefa">✕</button>';

    item.querySelector(".task-text").textContent = tarefa.texto;

    listaTarefas.appendChild(item);
  });

  const concluidas = tarefas.filter(function (t) {
    return t.concluida;
  }).length;
  contador.textContent =
    tarefas.length > 0
      ? concluidas + " de " + tarefas.length + " tarefas concluídas"
      : "";
}

function salvarERenderizar() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(tarefas));
  renderizar();
}

function carregarTarefas() {
  const dadosSalvos = localStorage.getItem(CHAVE_STORAGE);
  return dadosSalvos ? JSON.parse(dadosSalvos) : [];
}
