const API_BASE = (import.meta.env?.VITE_API_BASE || "/api").replace(/\/+$/, "");

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {}),
      },
    });
  } catch {
    throw new Error(
      "Não foi possível conectar à API. Confira a URL configurada e se o backend está disponível.",
    );
  }

  const contentType = response.headers.get("content-type") || "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      body && typeof body === "object"
        ? body.mensagem ||
          body.message ||
          body.erro ||
          body.error ||
          body.detail ||
          JSON.stringify(body)
        : body || "Resposta vazia do servidor.";

    console.error("Erro na API:", {
      caminho: path,
      status: response.status,
      resposta: body,
    });

    throw new Error(`Erro HTTP ${response.status}: ${message}`);
  }

  return body;
}

// Estas rotas correspondem às rotas que já existem no Express da equipe.
export const api = {
  listarTarefas: () => request("/tarefas"),
  criarTarefa: (dados) =>
    request("/tarefas", { method: "POST", body: JSON.stringify(dados) }),
  atualizarTarefa: (id, dados) =>
    request(`/tarefas/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(dados),
    }),
  excluirTarefa: (id) =>
    request(`/tarefas/${encodeURIComponent(id)}`, { method: "DELETE" }),
  listarCategorias: () => request("/categorias"),
  criarCategoria: (dados) =>
    request("/categorias", { method: "POST", body: JSON.stringify(dados) }),
  atualizarCategoria: (id, dados) =>
    request(`/categorias/${encodeURIComponent(id)}`, {
      method: "PUT",
      body: JSON.stringify(dados),
    }),
  excluirCategoria: (id) =>
    request(`/categorias/${encodeURIComponent(id)}`, { method: "DELETE" }),
  listarConquistas: () => request("/conquistas"),
  obterDashboard: () => request("/dashboard"),
  obterProgresso: () => request("/dashboard/progresso"),
};

// O backend original aceita estes campos para uma tarefa.
// Os campos visuais adicionais do formulário são mantidos separadamente no navegador.
export function tarefaDaApi(tarefa, metadadosLocais = {}) {
  const status = tarefa.concluida
    ? "concluida"
    : metadadosLocais.status === "andamento"
      ? "andamento"
      : "pendente";

  return {
    id: tarefa.id,
    name: tarefa.titulo || "",
    desc: tarefa.descricao || "",
    cat: tarefa.categoriaId ?? "",
    prio: metadadosLocais.prio || "media",
    date: metadadosLocais.date || "",
    time: metadadosLocais.time || "",
    repeat: metadadosLocais.repeat || "unica",
    freq: metadadosLocais.freq || "semanal",
    status,
    overdue: Boolean(
      metadadosLocais.date &&
      metadadosLocais.date < obterDataLocal() &&
      status !== "concluida",
    ),
  };
}

// Envia exclusivamente os campos que os controllers originais reconhecem.
export function tarefaParaApi(tarefa) {
  const dados = {};

  if (Object.hasOwn(tarefa, "name"))
    dados.titulo = String(tarefa.name || "").trim();
  if (Object.hasOwn(tarefa, "desc"))
    dados.descricao = String(tarefa.desc || "").trim();
  if (Object.hasOwn(tarefa, "cat"))
    dados.categoriaId = tarefa.cat === "" ? null : tarefa.cat;
  if (Object.hasOwn(tarefa, "status"))
    dados.concluida = tarefa.status === "concluida";

  return dados;
}

export function categoriaDaApi(categoria) {
  return {
    id: categoria.id,
    name: categoria.nome || "",
    description: categoria.descricao || "",
    color: categoria.cor || "#943dff",
  };
}

export function categoriaParaApi(categoria) {
  return {
    nome: String(categoria.name || "").trim(),
    descricao: String(categoria.description || "").trim(),
    cor: categoria.color || "#943dff",
  };
}

function obterDataLocal() {
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}
