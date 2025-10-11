import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../ItemCount/ItemCount';
import { CartContext } from '../../context/CartContext';
import './ItemDetail.css';

const ItemDetail = ({ id, name, image, category, description, price, stock }) => {
  const [quantityAdded, setQuantityAdded] = useState(0);
  const { addItem } = useContext(CartContext);

  const handleOnAdd = (quantity) => {
    setQuantityAdded(quantity);
    const item = { id, name, price, image };
    addItem(item, quantity);
  };

  return (
    <article className="ItemDetail">
      <div className="ItemDetail-image-container">
        <img src={image} alt={name} className="ItemDetail-image" />
      </div>
      <div className="ItemDetail-content">
        <header>
          <h2 className="ItemDetail-title">{name}</h2>
        </header>
        <section>
          <p className="ItemDetail-category">Categoría: {category}</p>
          <p className="ItemDetail-description">Descripción: {description}</p>
          <p className="ItemDetail-stock">
            Stock disponible: <span style={{ color: stock > 0 ? 'inherit' : '#dc3545', fontWeight: 'bold' }}>{stock}</span>
          </p>
          <p className="ItemDetail-price">${price}</p>
        </section>

        <footer>
          { stock > 0 ? (
              quantityAdded > 0 ? (
                <div className="PostPurchase-options">
                  <Link to='/' className='Option Button-secondary'>Seguir Comprando</Link>
                  <Link to='/cart' className='Option Button-primary'>Terminar Compra</Link>
                </div>
              ) : (
                <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
              )
            ) : (
              <p className="ItemDetail-out-of-stock">AGOTADO</p>
            )
          }
        </footer>
      </div>
    </article>
  );
};

export default ItemDetail;