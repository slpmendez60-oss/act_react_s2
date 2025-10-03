'use client';

export default function TarjetaDinamica({ titulo, contenido, colorFondo, colorTexto, ancho, activo }) {
  const estilos = {
    backgroundColor: colorFondo,
    color: colorTexto,
    width: ancho,
    padding: "16px",
    margin: "8px",
    borderRadius: "10px",
    border: activo ? "2px solid green" : "2px solid red",
    boxShadow: activo ? "0 4px 10px rgba(0,0,0,0.2)" : "none"
  };

  return (
    <div style={estilos}>
      <h2>{titulo}</h2>
      <p>{contenido}</p>
    </div>
  );
}
