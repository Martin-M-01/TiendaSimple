import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 3000

// Middlewares
app.use(cors())
app.use(express.json())

// Datos de productos
const productos = [
  {
    id: 1,
    nombre: 'Auriculares Bluetooth JBL Tune 520BT',
    precio: 95000,
    descripcion: 'Auriculares inalámbricos on-ear con micrófono y batería de larga duración.',
    imagen: '/images/auriculares-jbl.png'
  },
  {
    id: 2,
    nombre: 'Parlante Bluetooth JBL Go Essential 2',
    precio: 75000,
    descripcion: 'Parlante portátil Bluetooth, resistente al polvo y al agua.',
    imagen: '/images/parlante-jbl.png'
  },
  {
    id: 3,
    nombre: 'Smartwatch Motorola Moto Watch Fit',
    precio: 120000,
    descripcion: 'Reloj inteligente con monitor de actividad física y GPS.',
    imagen: '/images/smartwatch-motorola.png'
  },
  {
    id: 4,
    nombre: 'Mouse inalámbrico Gadnic M170',
    precio: 10000,
    descripcion: 'Mouse inalámbrico Bluetooth, batería recargable con entrada USB.',
    imagen: '/images/mouse-gadnic.jpeg'
  },
  {
    id: 5,
    nombre: 'Cámara Web Gadnic Full HD 1080P',
    precio: 20000,
    descripcion: 'Cámara Web, 1080P de resolución, micrófono integrado, 30 FPS estables.',
    imagen: '/images/webcam-gadnic.jpeg'
  },
  {
    id: 6,
    nombre: 'Hub Portátil TP-Link de 4 Puertos USB 3.0',
    precio: 25000,
    descripcion: 'Hub Portátil TP-Link. Permite conectar 4 dispositivos al mismo puerto USB.',
    imagen: '/images/hub-tplink.png'
  },
  {
    id: 7,
    nombre: 'PowerBank Xiaomi Pocket Edition Pro',
    precio: 80000,
    descripcion: 'Banco de energía, compacto y ligero. Carga rápida bidireccional tipo C. Capaz de cargar dos dispositivos simultáneamente.',
    imagen: '/images/powerbank-xiaomi.png'
  },
  {
    id: 8,
    nombre: 'Pen Drive Sandisk 16GB Blade',
    precio: 16000,
    descripcion: 'Memoria USB con 16GB de almacenamiento. Diseño delgado, compacto y resistente.',
    imagen: '/images/pendrive-sandisk.png'
  },
  {
    id: 9,
    nombre: 'Disco Externo WESTERN DIGITAL 1TB USB 3.0',
    precio: 260000,
    descripcion: 'Disco Externo HDD con 1TB de almacenamiento.',
    imagen: '/images/disco-western-digital.png'
  },
  {
    id: 10,
    nombre: 'Impresora EPSON Ecotank L1350',
    precio: 400000,
    descripcion: 'Impresora monofunción, conectividad USB y Wi-Fi. Incluye 4 botellas (C,M,Y,K)',
    imagen: '/images/impresora-epson.png'
  }
]

// Endpoint: listado de productos
app.get('/api/productos', (req, res) => {
  res.json(productos)
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado en http://localhost:${PORT}`)
})
