import { useState, useEffect } from 'react';
import { getProductById } from '../data/products';
import ItemDetail from './ItemDetail';
import { useParams } from 'react-router-dom';

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Usamos useParams para obtener el ID del producto de la URL
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProductById(itemId)
      .then(res => setProduct(res))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) {
    return <h1>Cargando Libros</h1>;
  }

  return (
    <div>
      <ItemDetail {...product} />
    </div>
  );
};

export default ItemDetailContainer;