import { Link } from 'react-router-dom'

function ProductoCard({ producto }) {
  return (
    <Link
      to={`/producto/${producto.id}`}
      className="producto-link"
    >
      <article className="producto-card">

        <img
          src={producto.imagen}
          alt={producto.nombre}
          className="producto-imagen"
        />

        <h2>{producto.nombre}</h2>

        <p className="precio">
          ${producto.precio.toLocaleString('es-AR')}
        </p>

        <span>Ver detalle →</span>

      </article>
    </Link>
  )
}

export default ProductoCard