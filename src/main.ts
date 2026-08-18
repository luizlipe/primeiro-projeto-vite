import { CATEGORIAS, type Categoria, type Despesa } from "./types";

// Estado da aplicação
let despesas: Despesa[] = [];

// Funções utilitárias
function gerarId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function calcularTotalGeral(): number {
  return despesas.reduce((total, despesa) => total + despesa.valor, 0);
}

function calcularTotalPorCategoria(categoria: Categoria): number {
  return despesas
    .filter((despesa) => despesa.categoria === categoria)
    .reduce((total, despesa) => total + despesa.valor, 0);
}

// Funções de renderização do DOM
function renderTotalGeral(): void {
  const total = calcularTotalGeral();
  const elemento = document.getElementById("totalGeral");
  if (elemento) {
    elemento.textContent = formatarMoeda(total);
  }
}

function renderCategoriasTotal(): void {
  const lista = document.getElementById("categoriasTotal");
  if (!lista) return;

  lista.innerHTML = "";

  CATEGORIAS.forEach((categoria) => {
    const total = calcularTotalPorCategoria(categoria);
    const li = document.createElement("li");
    li.className = "categoria-item";
    li.innerHTML = `
      <span class="categoria-nome">${categoria}</span>
      <span class="categoria-valor">${formatarMoeda(total)}</span>
    `;
    lista.appendChild(li);
  });
}

function renderDespesas(): void {
  const lista = document.getElementById("despesasLista");
  if (!lista) return;

  lista.innerHTML = "";

  if (despesas.length === 0) {
    const li = document.createElement("li");
    li.className = "vazio-mensagem";
    li.textContent = "Nenhuma despesa adicionada";
    lista.appendChild(li);
    return;
  }

  despesas.forEach((despesa) => {
    const li = document.createElement("li");
    li.className = "despesa-item";
    li.setAttribute("data-id", despesa.id);
    li.innerHTML = `
      <div class="despesa-info">
        <span class="despesa-titulo">${despesa.titulo}</span>
        <span class="despesa-categoria">${despesa.categoria}</span>
      </div>
      <div class="despesa-valor">${formatarMoeda(despesa.valor)}</div>
      <div class="despesa-acoes">
        <button class="btn-editar" data-id="${despesa.id}">Editar</button>
        <button class="btn-remover" data-id="${despesa.id}">Remover</button>
      </div>
    `;
    lista.appendChild(li);
  });
}

// Funções de lógica de negócio
function adicionarDespesa(titulo: string, valor: number, categoria: Categoria): void {
  if (!titulo || valor <= 0) {
    alert("Preencha todos os campos corretamente");
    return;
  }

  const novaDespesa: Despesa = {
    id: gerarId(),
    titulo,
    valor,
    categoria,
  };

  despesas.push(novaDespesa);
  renderDespesas();
  renderTotalGeral();
  renderCategoriasTotal();
  limparFormulario();
}

function removerDespesa(id: string): void {
  despesas = despesas.filter((despesa) => despesa.id !== id);
  renderDespesas();
  renderTotalGeral();
  renderCategoriasTotal();
}

function editarDespesa(
  id: string,
  titulo: string,
  valor: number,
  categoria: Categoria
): void {
  const despesa = despesas.find((d) => d.id === id);
  if (despesa) {
    despesa.titulo = titulo;
    despesa.valor = valor;
    despesa.categoria = categoria;
    renderDespesas();
    renderTotalGeral();
    renderCategoriasTotal();
    limparFormulario();
  }
}

function limparFormulario(): void {
  const inputTitulo = document.getElementById("inputTitulo") as HTMLInputElement;
  const inputValor = document.getElementById("inputValor") as HTMLInputElement;
  const selectCategoria = document.getElementById(
    "selectCategoria"
  ) as HTMLSelectElement;

  if (inputTitulo) inputTitulo.value = "";
  if (inputValor) inputValor.value = "";
  if (selectCategoria) selectCategoria.value = CATEGORIAS[0];
}

function carregarFormularioEdicao(id: string): void {
  const despesa = despesas.find((d) => d.id === id);
  if (!despesa) return;

  const inputTitulo = document.getElementById("inputTitulo") as HTMLInputElement;
  const inputValor = document.getElementById("inputValor") as HTMLInputElement;
  const selectCategoria = document.getElementById(
    "selectCategoria"
  ) as HTMLSelectElement;
  const btnAdicionar = document.getElementById("btnAdicionar");

  if (inputTitulo) inputTitulo.value = despesa.titulo;
  if (inputValor) inputValor.value = despesa.valor.toString();
  if (selectCategoria) selectCategoria.value = despesa.categoria;

  if (btnAdicionar) {
    btnAdicionar.textContent = "Atualizar";
    btnAdicionar.setAttribute("data-editando-id", id);
  }
}

// Event listeners
function configurarEventListeners(): void {
  const btnAdicionar = document.getElementById("btnAdicionar");
  if (btnAdicionar) {
    btnAdicionar.addEventListener("click", () => {
      const inputTitulo = document.getElementById("inputTitulo") as HTMLInputElement;
      const inputValor = document.getElementById("inputValor") as HTMLInputElement;
      const selectCategoria = document.getElementById(
        "selectCategoria"
      ) as HTMLSelectElement;

      const titulo = inputTitulo?.value || "";
      const valor = parseFloat(inputValor?.value || "0");
      const categoria = (selectCategoria?.value as Categoria) || CATEGORIAS[0];
      const editandoId = btnAdicionar.getAttribute("data-editando-id");

      if (editandoId) {
        editarDespesa(editandoId, titulo, valor, categoria);
        btnAdicionar.textContent = "Adicionar";
        btnAdicionar.removeAttribute("data-editando-id");
      } else {
        adicionarDespesa(titulo, valor, categoria);
      }
    });
  }

  const lista = document.getElementById("despesasLista");
  if (lista) {
    lista.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;

      if (target.classList.contains("btn-remover")) {
        const id = target.getAttribute("data-id");
        if (id) removerDespesa(id);
      }

      if (target.classList.contains("btn-editar")) {
        const id = target.getAttribute("data-id");
        if (id) carregarFormularioEdicao(id);
      }
    });
  }

  // Enter para adicionar despesa
  const inputValor = document.getElementById("inputValor");
  if (inputValor) {
    inputValor.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        btnAdicionar?.click();
      }
    });
  }
}

// Inicialização da aplicação
function inicializar(): void {
  renderTotalGeral();
  renderCategoriasTotal();
  renderDespesas();
  configurarEventListeners();
}

document.addEventListener("DOMContentLoaded", inicializar);
 