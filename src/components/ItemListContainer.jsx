import { useState, useEffect } from 'react';
import { getProducts } from '../data/products';
import ItemList from './ItemList';
import { useParams } from 'react-router-dom';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);

    getProducts(categoryId)
      .then(res => setProducts(res))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));

  }, [categoryId]);

  if (loading) {
    return <h1>Cargando Libros</h1>;
  }

  return (
    <div>
      <h1>{greeting}</h1>
      <ItemList products={products} />
    </div>
  );
};

export default ItemListContainer;