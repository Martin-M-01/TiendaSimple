import { useEffect, useState } from 'react'
import ProductoCard from '../components/ProductoCard'

function Catalogo() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

  useEffect(() => {
    fetch(`${API_URL}/api/productos`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('Error al obtener los productos')
        }

        return respuesta.json()
      })
      .then((datos) => {
        setProductos(datos)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => {
        setCargando(false)
      })
  }, [])

  return (
    <main className="catalogo">
      <h1>TiendaSimple</h1>
      <p>¡Bienvenido! Puede explorar nuestro catálogo de productos.</p>

      {cargando && <p>Cargando productos...</p>}

      {error && <p>Error: {error}</p>}

      {!cargando && !error && (
        <section className="productos">
          {productos.map((producto) => (
            <ProductoCard
              key={producto.id}
              producto={producto}
            />
          ))}
        </section>
      )}
    </main>
  )
}

export default Catalogo