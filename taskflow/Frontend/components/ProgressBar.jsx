function ProgressBar({ valor = 0 }) {
  return (
    <div>
      <progress value={valor} max="100" />
      <span>{valor}% concluído</span>
    </div>
  );
}
export default ProgressBar;
