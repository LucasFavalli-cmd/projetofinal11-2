
import { fileURLToPath } from "url";

// Caminho do arquivo de tarefas
export const tarefasFile = fileURLToPath(
    new URL("../../ArmazenamentoDados/tarefas.JSON", import.meta.url)
);

// Caminho do arquivo de categorias
export const categoriasFile = fileURLToPath(
    new URL("../../ArmazenamentoDados/categorias.JSON", import.meta.url)
);

// Caminho do arquivo de conquistas
export const conquistasFile = fileURLToPath(
    new URL("../../ArmazenamentoDados/conquistas.JSON", import.meta.url)
);

// Caminho do arquivo de progresso do jogador
export const progressoFile = fileURLToPath(
    new URL("../../ArmazenamentoDados/progresso.JSON", import.meta.url)
);
