const API = "http://localhost:3000/tarefas";
const listaEl = document.getElementById("lista");
const totalEl = document.getElementById("total");
const emptyEl = document.getElementById("empty");
const descricaoEl = document.getElementById("descricao");
const btnAdd = document.getElementById("btnAdd");
const limparBtn = document.getElementById("limparConcluidas");

btnAdd.addEventListener("click", addTarefa);
descricaoEl.addEventListener("keydown", (e) => { if (e.key === "Enter") addTarefa(); });
limparBtn.addEventListener("click", limparConcluidas);

async function carregarTarefas() {
  try {
    const res = await fetch(API);
    const tarefas = await res.json();

    listaEl.innerHTML = "";

    if (!tarefas || tarefas.length === 0) {
      emptyEl.style.display = "block";
      totalEl.textContent = "0 tarefas";
      return;
    }

    emptyEl.style.display = "none";

    tarefas.forEach(t => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";

      const span = document.createElement("div");
      span.className = "tarefa-text";

      span.innerHTML = `
        <strong>${t.descricao}</strong>
        <div class="small text-muted">
          Criado: ${new Date(t.data_criacao).toLocaleString()}
        </div>
      `;

      if (t.status) {
        span.classList.add("text-decoration-line-through", "text-success");
      }

      const actions = document.createElement("div");
      actions.className = "btn-group";

      const toggle = document.createElement("button");
      toggle.className = "btn btn-sm btn-outline-success";
      toggle.innerHTML = t.status
        ? '<i class="bi-arrow-counterclockwise"></i>'
        : '<i class="bi-check2"></i>';
      toggle.onclick = () => toggleStatus(t.id);

      const del = document.createElement("button");
      del.className = "btn btn-sm btn-outline-danger";
      del.innerHTML = '<i class="bi-trash"></i>';
      del.onclick = () => remover(t.id);

      actions.appendChild(toggle);
      actions.appendChild(del);

      li.appendChild(span);
      li.appendChild(actions);

      listaEl.appendChild(li);
    });

    totalEl.textContent = `${tarefas.length} ${tarefas.length === 1 ? "tarefa" : "tarefas"}`;
  } catch (err) {
    console.error(err);
    emptyEl.style.display = "block";
    emptyEl.textContent = "Erro ao carregar tarefas.";
  }
}

async function addTarefa() {
  const descricao = descricaoEl.value.trim();
  if (!descricao) return descricaoEl.focus();

  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ descricao })
    });

    descricaoEl.value = "";
    carregarTarefas();
  } catch (err) {
    console.error(err);
    alert("Erro ao adicionar tarefa");
  }
}

async function toggleStatus(id) {
  try {
    await fetch(`${API}/${id}`, { method: "PUT" });
    carregarTarefas();
  } catch (err) {
    console.error(err);
  }
}

async function remover(id) {
  if (!confirm("Deseja remover esta tarefa?")) return;

  try {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    carregarTarefas();
  } catch (err) {
    console.error(err);
  }
}

async function limparConcluidas() {
  if (!confirm("Remover todas as tarefas concluídas?")) return;

  try {
    const res = await fetch(API);
    const tarefas = await res.json();
    const concluidas = tarefas.filter(t => t.status);

    for (const t of concluidas) {
      await fetch(`${API}/${t.id}`, { method: "DELETE" });
    }

    carregarTarefas();
  } catch (err) {
    console.error(err);
  }
}

carregarTarefas();
