'use client';

export default function TarjetaTailwind({ titulo, descripcion, imagen, etiqueta }) {
  return (
    <div className="flex flex-col p-4 m-2 w-64 bg-white text-gray-800 border border-gray-200 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300">
      <img src={imagen} alt={titulo} className="rounded-md mb-3" />
      <h2 className="text-lg font-bold">{titulo}</h2>
      <p className="text-sm text-gray-600 mb-2">{descripcion}</p>
      <span className="text-xs font-semibold text-blue-600">{etiqueta}</span>
    </div>
  );
}
