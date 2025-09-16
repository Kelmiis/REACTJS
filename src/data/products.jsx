const products = [
  { id: '1', name: 'Libro 1', category: 'Comedia', price: 1500, stock: 10, description: 'Comienza la diversion con esta historia', img: 'https://via.placeholder.com/150x200/4287f5/ffffff?text=Laptop' },
  { id: '2', name: 'Libro 2', category: 'Terror', price: 800, stock: 25, description: 'Cuando menos te lo esperabas el terror te atrapara', img: 'https://via.placeholder.com/150x200/f54242/ffffff?text=Smartphone' },
  { id: '3', name: 'Libro 3', category: 'Romance', price: 120, stock: 50, description: 'La historia de Lucas te conmovera', img: 'https://via.placeholder.com/150x200/42f567/ffffff?text=Teclado' },
  { id: '4', name: 'Libro 4', category: 'Historia', price: 400, stock: 15, description: 'Personalidad y Poder', img: 'https://via.placeholder.com/150x200/f5b042/ffffff?text=Monitor' }
];

export const getProducts = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (categoryId) {
        resolve(products.filter(prod => prod.category === categoryId));
      } else {
        resolve(products);
      }
    }, 500);
  });
};

export const getProductById = (productId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === productId));
    }, 500);
  });
};