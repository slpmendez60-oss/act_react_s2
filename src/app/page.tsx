'use client';

import TarjetaGlobal from './components/TarjetaGlobal';
import TarjetaModulo from './components/TarjetaModulo';
import TarjetaDinamica from './components/TarjetaDinamica';
import TarjetaTailwind from './components/TarjetaTailwind';

export default function Home() {
  return (
    <main className="p-8 space-y-8">
      <section>
        <h1 className="text-2xl font-bold mb-4">CSS Global</h1>
        <TarjetaGlobal titulo="Global" contenido="Soy una tarjeta con estilos globales" color="blue" />
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">CSS Modules</h1>
        <TarjetaModulo nombre="Modulo" descripcion="Soy una tarjeta modular" categoria="Demo" variante="tarjetaPrimaria" />
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">Estilos en Línea</h1>
        <TarjetaDinamica titulo="Dinamica" contenido="Soy una tarjeta dinámica" colorFondo="#ffe4e6" colorTexto="#333" ancho="300px" activo={true} />
      </section>

      <section>
        <h1 className="text-2xl font-bold mb-4">Tailwind CSS</h1>
        <TarjetaTailwind titulo="Tailwind" descripcion="Soy una tarjeta con Tailwind" imagen="https://placekitten.com/200/200" etiqueta="Etiqueta" />
      </section>
    </main>
  );
}
