const productos = [
  // SUPLEMENTOS
  {
    id: '1',
    nombre: 'Proteína Whey Gold 2kg',
    descripcion: 'Proteína de suero de alta calidad para aumentar masa muscular.',
    categoria: 'Suplementos',
    marca: 'Optimum Nutrition',
    precio: 18000,
    stock: 15,
    rating: 4.8,
    imagen: 'https://i.postimg.cc/XvvxMz4z/whey-gold-2-lbs-optimum-nutrition-on-pote-2-lbs.jpg'
  },
  {
    id: '2',
    nombre: 'Creatina Monohidratada 300g',
    descripcion: 'Mejora la fuerza y el rendimiento físico.',
    categoria: 'Suplementos',
    marca: 'Universal',
    precio: 9500,
    stock: 20,
    rating: 4.7,
    imagen: 'https://i.postimg.cc/Mp5tFS2L/2.webp'
  },
  {
    id: '3',
    nombre: 'Pre Entreno C4 Original',
    descripcion: 'Aumenta energía y enfoque durante el entrenamiento.',
    categoria: 'Suplementos',
    marca: 'Cellucor',
    precio: 11000,
    stock: 10,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/52gpRVd7/3.webp'
  },
  {
    id: '4',
    nombre: 'BCAA 2:1:1 500g',
    descripcion: 'Reduce la fatiga muscular y acelera la recuperación.',
    categoria: 'Suplementos',
    marca: 'Star Nutrition',
    precio: 8900,
    stock: 12,
    rating: 4.5,
    imagen: 'https://i.postimg.cc/FHpGB45S/4.webp'
  },

  // ROPA (CON VARIANTES)
  {
    id: '5',
    nombre: 'Remera Dry Fit Hombre',
    descripcion: 'Tela respirable ideal para entrenamientos intensos.',
    categoria: 'Ropa',
    marca: 'IronFit',
    precio: 4500,
    rating: 4.4,
    imagen: 'https://i.postimg.cc/kgswpm3B/5.jpg', // Imagen principal actualizada
   
  },
  {
    id: '6',
    nombre: 'Calza Deportiva Mujer',
    descripcion: 'Calza elastizada de alta compresión.',
    categoria: 'Ropa',
    marca: 'IronFit',
    precio: 5200,
    stock: 18,
    rating: 4.7,
    imagen: 'https://i.postimg.cc/Hkz3hgD0/6.jpg'
  },
  {
    id: '7',
    nombre: 'Buzo Deportivo Unisex',
    descripcion: 'Ideal para antes y después del entrenamiento.',
    categoria: 'Ropa',
    marca: 'Nike',
    precio: 9800,
    stock: 8,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/3xYn1w6k/7.webp'
  },

  // ACCESORIOS
  {
    id: '8',
    nombre: 'Guantes de Entrenamiento',
    descripcion: 'Protección y mejor agarre para pesas.',
    categoria: 'Accesorios',
    marca: 'Adidas',
    precio: 3900,
    stock: 30,
    rating: 4.5,
    imagen: 'https://i.postimg.cc/y8jnbH4p/8.jpg'
  },
  {
    id: '9',
    nombre: 'Cinturón de Levantamiento',
    descripcion: 'Soporte lumbar para ejercicios pesados.',
    categoria: 'Accesorios',
    marca: 'Harbinger',
    precio: 7600,
    stock: 10,
    rating: 4.8,
    imagen: 'https://i.postimg.cc/pLRqCd7V/9.webp'
  },
  {
    id: '10',
    nombre: 'Botella Shaker 700ml',
    descripcion: 'Ideal para batidos y suplementos.',
    categoria: 'Accesorios',
    marca: 'IronFit',
    precio: 2200,
    stock: 40,
    rating: 4.3,
    imagen: 'https://i.postimg.cc/t4p2kgfy/10.webp'
  },

  // EQUIPAMIENTO
  {
    id: '11',
    nombre: 'Mancuerna Ajustable 20kg',
    descripcion: 'Set completo de discos y barra.',
    categoria: 'Equipamiento',
    marca: 'IronFit',
    precio: 25000,
    stock: 6,
    rating: 4.9,
    imagen: 'https://i.postimg.cc/vZb3hmjb/11.jpg'
  },
  {
    id: '12',
    nombre: 'Barra Olímpica 20kg',
    descripcion: 'Barra profesional para levantamiento.',
    categoria: 'Equipamiento',
    marca: 'Rogue',
    precio: 42000,
    stock: 4,
    rating: 5.0,
    imagen: 'https://i.postimg.cc/HkdBzLKD/12.webp'
  },
  {
    id: '13',
    nombre: 'Banco Plano de Pesas',
    descripcion: 'Banco resistente para entrenamiento completo.',
    categoria: 'Equipamiento',
    marca: 'IronFit',
    precio: 31000,
    stock: 5,
    rating: 4.7,
    imagen: 'https://i.postimg.cc/x1nt5d70/13.webp'
  },

  // MÁS PRODUCTOS
  {
    id: '14',
    nombre: 'Colchoneta Yoga',
    descripcion: 'Antideslizante y cómoda.',
    categoria: 'Accesorios',
    marca: 'Reebok',
    precio: 4800,
    stock: 22,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/J4bpjXTr/14.webp'
  },
  {
    id: '15',
    nombre: 'Soga para Saltar',
    descripcion: 'Ideal para cardio y coordinación.',
    categoria: 'Accesorios',
    marca: 'Everlast',
    precio: 3100,
    stock: 35,
    rating: 4.4,
    imagen: 'https://i.postimg.cc/T1jn5VTN/15.webp'
  },
  {
    id: '16',
    nombre: 'Proteína Vegana',
    descripcion: 'Proteína vegetal sin lactosa.',
    categoria: 'Suplementos',
    marca: 'VeggieFit',
    precio: 16500,
    stock: 9,
    rating: 4.5,
    imagen: 'https://i.postimg.cc/9XydkhyX/16.avif'
  },
  {
    id: '17',
    nombre: 'Short Deportivo Hombre',
    descripcion: 'Liviano y cómodo.',
    categoria: 'Ropa',
    marca: 'Puma',
    precio: 5200,
    stock: 16,
    rating: 4.4,
    imagen: 'https://i.postimg.cc/cC7ftRdF/17.webp'
  },
  {
    id: '18',
    nombre: 'Top Deportivo Mujer',
    descripcion: 'Soporte medio para entrenamientos.',
    categoria: 'Ropa',
    marca: 'Nike',
    precio: 4600,
    stock: 14,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/MH01f7zs/18.webp'
  },
  {
    id: '19',
    nombre: 'Discos Olímpicos 10kg',
    descripcion: 'Discos recubiertos de goma.',
    categoria: 'Equipamiento',
    marca: 'IronFit',
    precio: 14000,
    stock: 10,
    rating: 4.8,
    imagen: 'https://i.postimg.cc/T1jn5VTc/19.webp'
  },
  {
    id: '20',
    nombre: 'Foam Roller',
    descripcion: 'Masaje muscular y recuperación.',
    categoria: 'Accesorios',
    marca: 'TriggerPoint',
    precio: 6300,
    stock: 18,
    rating: 4.7,
    imagen: 'https://i.postimg.cc/SRLcY6mY/20.webp'
  },
  {
    id: '21',
    nombre: 'Aminoácidos Líquidos',
    descripcion: 'Recuperación muscular rápida.',
    categoria: 'Suplementos',
    marca: 'ENA',
    precio: 7200,
    stock: 13,
    rating: 4.4,
    imagen: 'https://i.postimg.cc/XqK9BfnG/21.webp'
  },
  {
    id: '22',
    nombre: 'Bolso Deportivo',
    descripcion: 'Amplio y resistente.',
    categoria: 'Accesorios',
    marca: 'Adidas',
    precio: 9800,
    stock: 7,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/VvPjNGPj/22.webp'
  },
  {
    id: '23',
    nombre: 'Step Aeróbico',
    descripcion: 'Ideal para rutinas de cardio.',
    categoria: 'Equipamiento',
    marca: 'Reebok',
    precio: 12500,
    stock: 6,
    rating: 4.5,
    imagen: 'https://i.postimg.cc/Hn0b8wTV/23.webp'
  },
  {
    id: '24',
    nombre: 'Zapatillas Training',
    descripcion: 'Estabilidad y confort.',
    categoria: 'Ropa',
    marca: 'Nike',
    precio: 32000,
    stock: 5,
    rating: 4.8,
    imagen: 'https://i.postimg.cc/Bb52PTJx/24.webp'
  },
  {
    id: '25',
    nombre: 'Omega 3',
    descripcion: 'Suplemento para salud articular.',
    categoria: 'Suplementos',
    marca: 'Now',
    precio: 6800,
    stock: 20,
    rating: 4.6,
    imagen: 'https://i.postimg.cc/4yRz3LRm/25.webp'
  }
];

export const getProductos = () => {
  let error = false
  return new Promise((resolve,reject) => {
    setTimeout(()=> {
      if(error){
        reject("algo salio mal")
      }else 
        resolve(productos)
    },2000)
  }
)
}
export const getOneProduct = (id) => {
    return new Promise((resolve) => {
     setTimeout(()=> {
   
      let prod = productos.find((p) => p.id === id)

      resolve(prod)
  },2000)
})
}


 