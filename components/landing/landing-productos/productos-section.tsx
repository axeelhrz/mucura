import ProductoCard from "./producto-card";

export default function ProductosSection() {
  const productos = [
    {
      id: "1",
      nombre: "Impresiones",
      descripcion: "Imprime tus diseños en alta calidad en una amplia variedad de productos y materiales.",
      imagen: "/img/print1.jpg",
      categoria: "Impresión",
      href: "/impresiones",
      destacado: true,
      rating: 4.9,
      reviews: 120
    },
    {
      id: "2",
      nombre: "Camisetas Premium",
      descripcion: "Camisetas de algodón 100% orgánico con diseños únicos y duraderos.",
      imagen: "/img/print2.jpg",
      categoria: "Ropa",
      href: "/productos/camisetas",
      rating: 4.8,
      reviews: 180
    },
    {
      id: "3",
      nombre: "Tazas Personalizadas",
      descripcion: "Tazas de cerámica de alta calidad con tus diseños favoritos.",
      imagen: "/img/printe3.jpg",
      categoria: "Accesorios",
      href: "/productos/tazas",
      rating: 4.7,
      reviews: 95
    },
    {
      id: "4",
      nombre: "Libros y Revistas",
      descripcion: "Impresión profesional de libros, revistas y publicaciones personalizadas.",
      imagen: "/img/land-1.jpg",
      categoria: "Publicaciones",
      href: "/productos/libros",
      rating: 4.9,
      reviews: 320
    },
    {
      id: "5",
      nombre: "Posters y Láminas",
      descripcion: "Posters de alta resolución en diferentes tamaños y materiales.",
      imagen: "/img/land-2.jpg",
      categoria: "Decoración",
      href: "/productos/posters",
      rating: 4.6,
      reviews: 140
    },
    {
      id: "6",
      nombre: "Stickers y Calcomanías",
      descripcion: "Stickers resistentes al agua y UV para cualquier superficie.",
      imagen: "/img/land-3.jpg",
      categoria: "Accesorios",
      href: "/productos/stickers",
      rating: 4.5,
      reviews: 75
    },
    {
      id: "7",
      nombre: "Bolsas Ecológicas",
      descripcion: "Bolsas de tela reutilizables con diseños personalizados y eco-friendly.",
      imagen: "/img/print1.jpg",
      categoria: "Accesorios",
      href: "/productos/bolsas",
      rating: 4.8,
      reviews: 200
    },
    {
      id: "8",
      nombre: "Tarjetas de Presentación",
      descripcion: "Tarjetas profesionales con acabados premium y diseños únicos.",
      imagen: "/img/print2.jpg",
      categoria: "Papelería",
      href: "/productos/tarjetas",
      rating: 4.7,
      reviews: 160
    }
  ];

  return (
    <section id="productos" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header minimalista */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-light text-gray-900 mb-4">
            Productos
          </h2>
          <div className="w-16 h-px bg-gray-300 mx-auto"></div>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {productos.map((producto) => (
            <ProductoCard
              key={producto.id}
              id={producto.id}
              nombre={producto.nombre}
              descripcion={producto.descripcion}
              imagen={producto.imagen}
              categoria={producto.categoria}
              href={producto.href}
              destacado={producto.destacado}
              rating={producto.rating}
              reviews={producto.reviews}
            />
          ))}
        </div>
      </div>
    </section>
  );
}