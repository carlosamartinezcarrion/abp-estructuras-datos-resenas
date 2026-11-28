export default function Estrellas({ valor, grande = false }) {
  return (
    <span
      className={`estrellas${grande ? " estrellas-grandes" : ""}`}
      style={{ "--valor": valor }}
      role="img"
      aria-label={`${Number(valor).toFixed(1)} de 5`}
    />
  );
}
