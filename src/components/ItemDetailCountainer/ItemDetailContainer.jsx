import { useState, useEffect } from "react";
import { getDoc, doc } from "firebase/firestore";
import { db } from '../../services/firebase/firebaseConfig';
import ItemDetail from "../ItemDetail/ItemDetail";
import { useParams } from "react-router-dom";

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { itemId } = useParams();

  useEffect(() => {
    setLoading(true);
    const docRef = doc(db, 'products', itemId);

    getDoc(docRef)
      .then(response => {
        if (response.exists()) {
          const data = response.data();
          const productAdapted = { id: response.id, ...data };
          setProduct(productAdapted);
        } else {
          console.log('El documento no existe');
        }
      })
      .catch(error => {
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [itemId]);

  if (loading) {
    return <h1>Cargando...</h1>;
  }

  return (
    <div>
      {product ? <ItemDetail {...product} /> : <h1>El producto no existe</h1>}
    </div>
  );
};

export default ItemDetailContainer;