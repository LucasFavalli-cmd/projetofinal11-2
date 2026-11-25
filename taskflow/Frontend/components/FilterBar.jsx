function FilterBar({ filtro, onChange }) {
  return (
    <div>
      <button onClick={() => onChange("todas")}>Todas</button>
      <button onClick={() => onChange("pendente")}>Pendentes</button>
      <button onClick={() => onChange("concluida")}>Concluídas</button>
    </div>
  );
}
export default FilterBar;
