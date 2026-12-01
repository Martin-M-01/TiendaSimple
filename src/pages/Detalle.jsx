import { useParams, Link } from 'react-router-dom'
import productos from '../data/productos'

function Detalle() {
  const { id } = useParams()

  const producto = productos.find(
    (producto) => producto.id === Number(id)
  )

  if (!producto) {
    return (
      <main className="detalle">
        <h1>Producto no encontrado</h1>
        <Link to="/">Volver al catálogo</Link>
      </main>
    )
  }

  return (
    <main className="detalle">
      <img
        src={producto.imagen}
        alt={producto.nombre}
        className="detalle-imagen"
      />
      
      <h1>{producto.nombre}</h1>

      <p>{producto.descripcion}</p>

      <p className="precio">
        ${producto.precio.toLocaleString('es-AR')}
      </p>

      <Link to="/">Volver al catálogo</Link>
    </main>
  )
}

export default Detalle